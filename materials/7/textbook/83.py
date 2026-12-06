num = int(input('Въведете число: '))
max_num = -1

...............:
    if max_num < num: 
        max_num = num
    
    num = int(input('Въведете ново число: '))

if max_num > 0:
    print('Най-голямата въведена стойност е: ' + str(max_num))
else: 
    print('Не е въведено нито едно положително число')
