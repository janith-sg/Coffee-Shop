using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class ReviewService
    {
        private readonly MongoDbService _db;

        public ReviewService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Review>> GetReviewsByProductIdAsync(string productId) =>
            await _db.Reviews.Find(x => x.ProductId == productId).ToListAsync();

        public async Task CreateReviewAsync(Review review)
        {
            var existingReview = await _db.Reviews.Find(r => r.ProductId == review.ProductId && r.UserId == review.UserId).FirstOrDefaultAsync();

            if (existingReview != null)
            {
                var updateReview = Builders<Review>.Update
                    .Set(r => r.Rating, review.Rating)
                    .Set(r => r.Comment, review.Comment)
                    .Set(r => r.CreatedAt, DateTime.UtcNow);
                await _db.Reviews.UpdateOneAsync(r => r.Id == existingReview.Id, updateReview);
            }
            else
            {
                await _db.Reviews.InsertOneAsync(review);
            }
            
            // Update product average rating
            var product = await _db.Products.Find(p => p.Id == review.ProductId).FirstOrDefaultAsync();
            if (product != null)
            {
                var allReviews = await GetReviewsByProductIdAsync(review.ProductId);
                var avg = allReviews.Any() ? allReviews.Average(r => r.Rating) : 0;
                var update = Builders<Product>.Update
                    .Set(p => p.AverageRating, avg)
                    .Set(p => p.ReviewCount, allReviews.Count);
                await _db.Products.UpdateOneAsync(p => p.Id == review.ProductId, update);
            }
        }
    }
}
