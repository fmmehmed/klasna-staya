name = input('Име: ')
invoice_num = int(input('Номер на фактурата: '))
total = float(input('Сума за плащане: '))


print('Уважаеми ' + name + ',')
print('Към настоящия момент дължите '+ str(total) + 
      'лв по фактура ' + str(invoice_num))

