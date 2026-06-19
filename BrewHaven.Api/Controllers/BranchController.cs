using BrewHaven.Api.Models;
using BrewHaven.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BrewHaven.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BranchController : ControllerBase
    {
        private readonly BranchService _branchService;

        public BranchController(BranchService branchService)
        {
            _branchService = branchService;
        }

        [HttpGet]
        public async Task<List<Branch>> Get() =>
            await _branchService.GetAllBranchesAsync();

        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<Branch>> Get(string id)
        {
            var branch = await _branchService.GetBranchByIdAsync(id);

            if (branch is null)
            {
                return NotFound();
            }

            return branch;
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Post(Branch newBranch)
        {
            await _branchService.CreateBranchAsync(newBranch);
            return CreatedAtAction(nameof(Get), new { id = newBranch.Id }, newBranch);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> Update(string id, Branch updatedBranch)
        {
            var branch = await _branchService.GetBranchByIdAsync(id);

            if (branch is null)
            {
                return NotFound();
            }

            updatedBranch.Id = branch.Id;
            await _branchService.UpdateBranchAsync(id, updatedBranch);

            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var branch = await _branchService.GetBranchByIdAsync(id);

            if (branch is null)
            {
                return NotFound();
            }

            await _branchService.RemoveBranchAsync(id);

            return NoContent();
        }
    }
}
