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
    public class OrderController : ControllerBase
    {
        private readonly OrderService _orderService;

        public OrderController(OrderService orderService)
        {
            _orderService = orderService;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<List<Order>> GetAll() =>
            await _orderService.GetAllOrdersAsync();

        [HttpGet("my-orders")]
        public async Task<List<Order>> GetMyOrders()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return await _orderService.GetOrdersByUserIdAsync(userId!);
        }

        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<Order>> Get(string id)
        {
            var order = await _orderService.GetOrderByIdAsync(id);

            if (order is null)
            {
                return NotFound();
            }

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var userRole = User.FindFirstValue(ClaimTypes.Role);

            if (userRole != "Admin" && order.UserId != userId)
            {
                return Forbid();
            }

            return order;
        }

        [HttpPost]
        public async Task<IActionResult> Post(Order newOrder)
        {
            newOrder.UserId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            newOrder.Status = "Pending";
            newOrder.CreatedAt = DateTime.UtcNow;
            newOrder.UpdatedAt = DateTime.UtcNow;

            await _orderService.CreateOrderAsync(newOrder);
            return CreatedAtAction(nameof(Get), new { id = newOrder.Id }, newOrder);
        }

        [Authorize(Roles = "Admin")]
        [HttpPatch("{id:length(24)}/status")]
        public async Task<IActionResult> UpdateStatus(string id, [FromBody] string status)
        {
            var order = await _orderService.GetOrderByIdAsync(id);

            if (order is null)
            {
                return NotFound();
            }

            await _orderService.UpdateOrderStatusAsync(id, status);

            return NoContent();
        }
    }
}
