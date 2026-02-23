import os

files = [
    '/Users/glebastasev/antiG/lukasheva/index.html',
    '/Users/glebastasev/antiG/lukasheva/services.html',
    '/Users/glebastasev/antiG/lukasheva/about.html',
    '/Users/glebastasev/antiG/lukasheva/contacts.html',
    '/Users/glebastasev/antiG/lukasheva/blog.html',
]

replacements = [
    ('tel:+77000000000', 'tel:+77077628263'),
    ('+7 (700) 000-00-00', '+7 (707) 762-82-63'),
    ('https://instagram.com/lukasheva', 'https://www.instagram.com/dasha.dancesport/'),
    ('@lukasheva.dance', '@dasha.dancesport'),
    ('https://t.me/lukasheva', 'https://t.me/daryalukasheva'),
    ('>@lukasheva<', '>@daryalukasheva<'),
    ('href="#" title="Instagram"', 'href="https://www.instagram.com/dasha.dancesport/" target="_blank" title="Instagram"'),
    ('href="#" title="WhatsApp"', 'href="https://wa.me/77077628263" target="_blank" title="WhatsApp"'),
    ('href="#" title="Telegram"', 'href="https://t.me/daryalukasheva" target="_blank" title="Telegram"'),
    ('href="#">Instagram</a>', 'href="https://www.instagram.com/dasha.dancesport/" target="_blank">Instagram</a>'),
    ('href="#">WhatsApp</a>', 'href="https://wa.me/77077628263" target="_blank">WhatsApp</a>'),
    ('href="#">Telegram</a>', 'href="https://t.me/daryalukasheva" target="_blank">Telegram</a>'),
    ('href="#" class="social-btn">\U0001f4ac WhatsApp', 'href="https://wa.me/77077628263" target="_blank" class="social-btn">\U0001f4ac WhatsApp'),
    ('href="#" class="social-btn">\u2708\ufe0f Telegram', 'href="https://t.me/daryalukasheva" target="_blank" class="social-btn">\u2708\ufe0f Telegram'),
    ('href="#" class="social-btn">\U0001f4f7 Instagram', 'href="https://www.instagram.com/dasha.dancesport/" target="_blank" class="social-btn">\U0001f4f7 Instagram'),
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    for old, new in replacements:
        content = content.replace(old, new)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Updated: {os.path.basename(filepath)}")

print("All contacts updated!")
