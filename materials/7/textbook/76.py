import random
from turtle import *

def build_block(width, height):
  turtle.forward(width/4)
  turtle.left(90)
  turtle.forward(height)
  turtle.right(90)
  turtle.forward(width)
  turtle.right(90)
  turtle.forward(height)
  turtle.left(90)
  turtle.forward(width/4)


screen = Screen()
screen.setup(800, 600)
turtle = Turtle()
turtle.penup()
turtle.goto(-400,-200)
turtle.pendown()

turtle.speed(100)

start = -400
........................: 
  width = random.randint(10, 40)
  height = random.randint(30, 60)
  build_block(width, height)
  start = start + 1.5*width

done()


  
