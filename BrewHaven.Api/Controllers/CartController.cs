using BrewHaven.Api.Models;
using BrewHaven.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BrewHaven.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CartController : ControllerBase
    {
        private readonly CartService _cartService;

        public CartController(CartService cartService)
        {
            _cartService = cartService;
        }

        [HttpGet]
        public async Task<ActionResult<Cart>> Get()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            return await _cartService.GetCartByUserIdAsync(userId);
        }

        [HttpPut]
        public async Task<IActionResult> Update(Cart updatedCart)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            updatedCart.UserId = userId; // Ensure user can only update their own cart
            await _cartService.UpdateCartAsync(userId, updatedCart);
            return NoContent();
        }

        [HttpDelete("clear")]
        public async Task<IActionResult> Clear()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            await _cartService.ClearCartAsync(userId);
            return NoContent();
        }
    }
}
