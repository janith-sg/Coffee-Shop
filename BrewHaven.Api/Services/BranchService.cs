using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class BranchService
    {
        private readonly MongoDbService _db;

        public BranchService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Branch>> GetAllBranchesAsync() =>
            await _db.Branches.Find(_ => true).ToListAsync();

        public async Task<Branch?> GetBranchByIdAsync(string id) =>
            await _db.Branches.Find(x => x.Id == id).FirstOrDefaultAsync();

        public async Task CreateBranchAsync(Branch newBranch) =>
            await _db.Branches.InsertOneAsync(newBranch);

        public async Task UpdateBranchAsync(string id, Branch updatedBranch) =>
            await _db.Branches.ReplaceOneAsync(x => x.Id == id, updatedBranch);

        public async Task RemoveBranchAsync(string id) =>
            await _db.Branches.DeleteOneAsync(x => x.Id == id);
    }
}
