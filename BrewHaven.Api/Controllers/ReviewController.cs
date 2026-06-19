using BrewHaven.Api.Models;
using BrewHaven.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BrewHaven.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReviewController : ControllerBase
    {
        private readonly ReviewService _reviewService;

        public ReviewController(ReviewService reviewService)
        {
            _reviewService = reviewService;
        }

        [HttpGet("product/{productId}")]
        public async Task<List<Review>> GetProductReviews(string productId) =>
            await _reviewService.GetReviewsByProductIdAsync(productId);

        public class CreateReviewDto
        {
            public string ProductId { get; set; } = null!;
            public int Rating { get; set; }
            public string? Comment { get; set; }
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] CreateReviewDto dto)
        {
            var review = new Review
            {
                ProductId = dto.ProductId,
                Rating = dto.Rating,
                Comment = dto.Comment,
                UserId = User.FindFirstValue(ClaimTypes.NameIdentifier)!,
                UserName = User.FindFirstValue("FullName") ?? "Customer",
                CreatedAt = DateTime.UtcNow
            };

            await _reviewService.CreateReviewAsync(review);
            return Ok(review);
        }
    }
}
