# Zkusím přečíst obsah HTML souboru
try:
    with open('moje-aplikace.html', 'r', encoding='utf-8') as f:
        content = f.read()
    print("Obsah souboru:")
    print(content)
    print(f"\nVelikost souboru: {len(content)} znaků")
except FileNotFoundError:
    print("Soubor nebyl nalezen.")
except Exception as e:
    print(f"Chyba při čtení souboru: {e}")