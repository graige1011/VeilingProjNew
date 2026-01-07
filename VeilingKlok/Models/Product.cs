namespace VeilingKlok.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal StartPrice { get; set; }

        public int SupplierId { get; set; }   // ADD THIS

        public bool IsApproved { get; set; } = false;

    }
}
      