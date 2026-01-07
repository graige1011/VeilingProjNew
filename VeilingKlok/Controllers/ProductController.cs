using Microsoft.AspNetCore.Mvc;
using VeilingKlok.Models;
using VeilingKlok.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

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

        // --------------------------------------------------
        // GET: Home page products → ONLY approved
        // --------------------------------------------------
        [AllowAnonymous]
        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetApprovedProducts()
        {
            var approved = await _db.Products
                .Where(p => p.IsApproved == true)
                .ToListAsync();

            return Ok(approved);
        }

        // --------------------------------------------------
        // GET product by ID
        // --------------------------------------------------
        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProductById(int id)
        {
            var product = await _db.Products.FindAsync(id);
            if (product == null)
                return NotFound();
            return Ok(product);
        }

        // --------------------------------------------------
        // Supplier: Add product
        // --------------------------------------------------
        [Authorize(Roles = "supplier")]
        [HttpPost("supplier-add")]
        public async Task<ActionResult<Product>> SupplierAddProduct(Product newProduct)
        {
            var supplierId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            newProduct.SupplierId = supplierId;
            newProduct.IsApproved = false;

            _db.Products.Add(newProduct);
            await _db.SaveChangesAsync();

            return Ok(newProduct);
        }

        // --------------------------------------------------
        // Supplier: Get own products
        // --------------------------------------------------
        [Authorize(Roles = "supplier")]
        [HttpGet("mine")]
        public async Task<ActionResult<List<Product>>> GetSupplierProducts()
        {
            var supplierId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var products = await _db.Products
                .Where(p => p.SupplierId == supplierId)
                .ToListAsync();

            return Ok(products);
        }

        // --------------------------------------------------
        // VEILINGMEESTER: Get all pending products
        // --------------------------------------------------
        [Authorize(Roles = "veilingmeester")]
        [HttpGet("pending")]
        public async Task<ActionResult<List<Product>>> GetPendingProducts()
        {
            var pending = await _db.Products
                .Where(p => p.IsApproved == false)
                .ToListAsync();

            return Ok(pending);
        }

        // --------------------------------------------------
        // VEILINGMEESTER: Get all approved products
        // --------------------------------------------------
        [Authorize(Roles = "veilingmeester")]
        [HttpGet("approved")]
        public async Task<ActionResult<List<Product>>> GetApprovedForVeilingMeester()
        {
            var approved = await _db.Products
                .Where(p => p.IsApproved == true)
                .ToListAsync();

            return Ok(approved);
        }

        // --------------------------------------------------
        // VEILINGMEESTER: Approve product
        // --------------------------------------------------
        [Authorize(Roles = "veilingmeester")]
        [HttpPut("approve/{id}")]
        public async Task<IActionResult> ApproveProduct(int id)
        {
            var product = await _db.Products.FindAsync(id);
            if (product == null)
                return NotFound("Product not found");

            product.IsApproved = true;

            await _db.SaveChangesAsync();
            return Ok("Product approved");
        }

        // --------------------------------------------------
        // VEILINGMEESTER: Remove from homepage
        // --------------------------------------------------
        [Authorize(Roles = "veilingmeester")]
        [HttpPut("unapprove/{id}")]
        public async Task<IActionResult> UnapproveProduct(int id)
        {
            var product = await _db.Products.FindAsync(id);

            if (product == null)
                return NotFound("Product not found");

            product.IsApproved = false;

            await _db.SaveChangesAsync();
            return Ok("Product removed from homepage");
        }
    }
}
