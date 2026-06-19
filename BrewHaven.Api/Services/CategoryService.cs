using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class CategoryService
    {
        private readonly MongoDbService _db;

        public CategoryService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Category>> GetAllCategoriesAsync() =>
            await _db.Categories.Find(_ => true).ToListAsync();

        public async Task<Category?> GetCategoryByIdAsync(string id) =>
            await _db.Categories.Find(x => x.Id == id).FirstOrDefaultAsync();

        public async Task CreateCategoryAsync(Category newCategory) =>
            await _db.Categories.InsertOneAsync(newCategory);

        public async Task UpdateCategoryAsync(string id, Category updatedCategory) =>
            await _db.Categories.ReplaceOneAsync(x => x.Id == id, updatedCategory);

        public async Task RemoveCategoryAsync(string id) =>
            await _db.Categories.DeleteOneAsync(x => x.Id == id);
    }
}
