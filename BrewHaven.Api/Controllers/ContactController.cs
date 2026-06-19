using BrewHaven.Api.Models;
using BrewHaven.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BrewHaven.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly ContactService _contactService;

        public ContactController(ContactService contactService)
        {
            _contactService = contactService;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<List<Contact>> Get() =>
            await _contactService.GetAllMessagesAsync();

        [HttpPost]
        public async Task<IActionResult> Post(Contact message)
        {
            message.CreatedAt = DateTime.UtcNow;
            await _contactService.CreateMessageAsync(message);
            return Ok();
        }
    }
}
