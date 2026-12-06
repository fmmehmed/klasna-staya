cards = int(input("Колко картички са продадени днес (цена 0.10 лв): "))
books = int(input("Колко книги са продадени днес (цена 3.20): "))
gifts = int(input("Колко подаръка са продадени днес (цена 5.15): "))

money = cards * 10 + books * 320 + gifts * 515;

print(round(money/100, 2))
