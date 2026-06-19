using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class ProductService
    {
        private readonly MongoDbService _db;

        public ProductService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Product>> GetAllProductsAsync() =>
            await _db.Products.Find(_ => true).ToListAsync();

        public async Task<Product?> GetProductByIdAsync(string id) =>
            await _db.Products.Find(x => x.Id == id).FirstOrDefaultAsync();

        public async Task CreateProductAsync(Product newProduct) =>
            await _db.Products.InsertOneAsync(newProduct);

        public async Task UpdateProductAsync(string id, Product updatedProduct) =>
            await _db.Products.ReplaceOneAsync(x => x.Id == id, updatedProduct);

        public async Task RemoveProductAsync(string id) =>
            await _db.Products.DeleteOneAsync(x => x.Id == id);
    }
}
