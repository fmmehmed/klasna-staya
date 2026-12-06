import random

adjectives = []
nouns = []

adjectives.append(input("Прилагателно дума - първи вариант: "))
adjectives.append(input("Прилагателно - втори вариант: "))

nouns.append(input("Съществително - първи вариант: "))
nouns.append(input("Съществително - втори вариант: "))

song = adjectives[random.randint(0, 1)] + " " + nouns[random.randint(0, 1)]
song = song.capitalize()
print(song)
