from django.core.management.base import BaseCommand
from products.models import Product


class Command(BaseCommand):
    help = 'Seed the database with sample products'

    def handle(self, *args, **options):
        self.stdout.write('Seeding products...')
        
        products_data = [
            {
                'name': 'Wireless Bluetooth Headphones',
                'description': 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
                'price': 149.99,
                'stock': 25
            },
            {
                'name': 'Smart Watch Series 5',
                'description': 'Fitness tracker with heart rate monitor, GPS, and water resistance.',
                'price': 299.99,
                'stock': 18
            },
            {
                'name': 'Portable Power Bank 20000mAh',
                'description': 'High-capacity power bank with fast charging support and dual USB ports.',
                'price': 49.99,
                'stock': 50
            },
            {
                'name': 'Mechanical Gaming Keyboard',
                'description': 'RGB backlit keyboard with Cherry MX switches and programmable keys.',
                'price': 129.99,
                'stock': 12
            },
            {
                'name': 'Wireless Mouse Pro',
                'description': 'Ergonomic wireless mouse with precision tracking and customizable buttons.',
                'price': 79.99,
                'stock': 30
            },
            {
                'name': 'USB-C Hub 7-in-1',
                'description': 'Multi-port adapter with HDMI, USB-A, SD card reader, and PD charging.',
                'price': 59.99,
                'stock': 40
            },
            {
                'name': 'Laptop Stand Aluminum',
                'description': 'Adjustable laptop stand for better ergonomics and cooling.',
                'price': 39.99,
                'stock': 35
            },
            {
                'name': 'Webcam 4K Ultra HD',
                'description': 'Professional streaming webcam with autofocus and noise-canceling mic.',
                'price': 199.99,
                'stock': 15
            },
            {
                'name': 'Desktop Microphone USB',
                'description': 'Condenser microphone for podcasting and video calls with stand.',
                'price': 89.99,
                'stock': 22
            },
            {
                'name': 'LED Desk Lamp Smart',
                'description': 'Dimmable desk lamp with wireless charging base and app control.',
                'price': 69.99,
                'stock': 28
            }
        ]
        
        created_count = 0
        for product_data in products_data:
            product, created = Product.objects.get_or_create(
                name=product_data['name'],
                defaults=product_data
            )
            if created:
                created_count += 1
                self.stdout.write(f'  Created: {product.name}')
            else:
                self.stdout.write(f'  Already exists: {product.name}')
        
        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {created_count} products!'))
