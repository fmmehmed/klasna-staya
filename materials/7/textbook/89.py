def branch(sz): 
  turtle.forward(sz/2)
  turtle.left(30)
  turtle.forward(sz)
  turtle.backward(sz)
  turtle.right(60)
  turtle.forward(sz)
  turtle.backward(sz)
  turtle.left(30)
  turtle.forward(sz/2)

def big_branch(sz1, sz2, sz3): 
  branch(sz1)
  branch(sz2)
  branch(sz3)
  turtle.backward(sz1 + sz2 + sz3)
  

from turtle import *
screen = Screen()
screen.setup(800, 600)
turtle = Turtle()
turtle.penup()
turtle.goto(0,0)
turtle.pendown()

turtle.speed(100)
turtle.left(90)

for num in range(12):
  big_branch(60, 40, 20)
  turtle.right(30)

done()

