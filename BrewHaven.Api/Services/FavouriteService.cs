using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class FavouriteService
    {
        private readonly MongoDbService _db;

        public FavouriteService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<string>> GetUserFavouritesAsync(string userId)
        {
            var favs = await _db.Favourites.Find(f => f.UserId == userId).ToListAsync();
            return favs.Select(f => f.ProductId).ToList();
        }

        public async Task<bool> ToggleFavouriteAsync(string userId, string productId)
        {
            var existing = await _db.Favourites.Find(f => f.UserId == userId && f.ProductId == productId).FirstOrDefaultAsync();
            if (existing != null)
            {
                await _db.Favourites.DeleteOneAsync(f => f.Id == existing.Id);
                return false; // Removed
            }
            else
            {
                await _db.Favourites.InsertOneAsync(new Favourite { UserId = userId, ProductId = productId });
                return true; // Added
            }
        }
        
        public async Task<List<Product>> GetUserFavouriteProductsAsync(string userId)
        {
            var productIds = await GetUserFavouritesAsync(userId);
            return await _db.Products.Find(p => productIds.Contains(p.Id)).ToListAsync();
        }
    }
}
