using Microsoft.AspNetCore.Mvc;
using VeilingKlok.Models;
using VeilingKlok.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace VeilingKlok.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public ProductController(ApplicationDbContext db)
        {
            _db = db;
        }

        // -------------------------
        // GET: api/Product
        // -------------------------
        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetAllProducts()
        {
            return Ok(await _db.Products.ToListAsync());
        }

        // -------------------------
        // GET: api/Product/{id}
        // -------------------------
        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProductById(int id)
        {
            var product = await _db.Products.FindAsync(id);

            if (product == null)
                return NotFound();

            return Ok(product);
        }

        // -------------------------
        // POST: api/Product
        // Public endpoint (Swagger & testing)
        // -------------------------
        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(Product newProduct)
        {
            _db.Products.Add(newProduct);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProductById), new { id = newProduct.Id }, newProduct);
        }

        // -------------------------
        // POST: api/Product/supplier-add
        // Only SUPPLIERS can add products from the frontend
        // -------------------------
        [Authorize(Roles = "supplier")]
        [HttpPost("supplier-add")]
        public async Task<ActionResult<Product>> SupplierAddProduct(Product newProduct)
        {
            _db.Products.Add(newProduct);
            await _db.SaveChangesAsync();

            return Ok(newProduct);
        }
    }
}
