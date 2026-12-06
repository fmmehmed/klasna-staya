# Start Code Here
OTG = ''
TOCHKI = 0
print("Здравей! Днес ще играем на викторина!")
OTG = input("Коя е столицата на България? А-Варна; B-София; C-Пловдив.")
if OTG == 'B':
  print("Браво!")
  TOCHKI = TOCHKI + 1
else:
  print("Помисли!")
print("Вашите точки са")
print(TOCHKI)
