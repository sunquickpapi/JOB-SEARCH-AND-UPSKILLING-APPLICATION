#!/usr/bin/env python3
# Simple script to add ONLY the Lucide script tag to profile.html

with open('profile.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Add Lucide script after Tailwind if not already present
if 'unpkg.com/lucide' not in content:
    content = content.replace(
        '<script src="https://cdn.tailwindcss.com"></script>',
        '<script src="https://cdn.tailwindcss.com"></script>\n    <!-- Load Lucide Icons -->\n    <script src="https://unpkg.com/lucide@latest"></script>'
    )
    print("Added Lucide CDN script tag")
else:
    print("Lucide script already present")

with open('profile.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done!")
