using BrewHaven.Api.Models;
using BrewHaven.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BrewHaven.Api.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class FavouriteController : ControllerBase
    {
        private readonly FavouriteService _favouriteService;

        public FavouriteController(FavouriteService favouriteService)
        {
            _favouriteService = favouriteService;
        }

        [HttpGet]
        public async Task<IActionResult> GetMyFavourites()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var favs = await _favouriteService.GetUserFavouritesAsync(userId);
            return Ok(favs);
        }

        [HttpGet("products")]
        public async Task<IActionResult> GetMyFavouriteProducts()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var products = await _favouriteService.GetUserFavouriteProductsAsync(userId);
            return Ok(products);
        }

        [HttpPost("{productId}")]
        public async Task<IActionResult> ToggleFavourite(string productId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var isAdded = await _favouriteService.ToggleFavouriteAsync(userId, productId);
            return Ok(new { isAdded });
        }
    }
}
