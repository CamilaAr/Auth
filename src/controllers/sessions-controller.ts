import { authConfig } from "@/configs/auth"
import { AppError } from "@/utils/AppError"
import { Request, Response } from "express"
import { sign } from "jsonwebtoken"

                                                                                

class SessionsController {
  async create(request: Request, response: Response) {
    const { username, password } = request.body

    const fakeuser = { 
      id: "1",
      username: "camilaaraujo",
      password: "123456",
      role: "seller"
    }   

    if (username !== fakeuser.username || password !== fakeuser.password) {
      throw new AppError("Invalid username or password", 401)
    }

    const { secret, expiresIn } = authConfig.jwt


    const token = sign({ role: fakeuser.role }, secret, {
      subject: String(fakeuser.id),
      expiresIn
    })

    return response.json({ message: token})
  }
}

export { SessionsController }
