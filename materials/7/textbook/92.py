name = input("Три ...: ")
year = int(input("...: "))
class_in_school = int(input("...: "))
class_letter = input("...: ")

causes = [input("Коя кауза е най-важна за теб: "),
          input("Коя кауза е втората по важност кауза: "),
          input("За коя друга кауза би работил: ")]

print("Радваме са да те посрещнем в клуба на доброволеца, " +
      name.split()[0] +
      " от " + str(class_in_school) + class_letter + "!")
print("Твоите каузи " + ", ".join(causes).casefold() + " са важни и за клуба на доброволеца в ... !")
