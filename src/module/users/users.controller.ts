import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './users.dto';

@Controller('auth')
export class UsersController {

    @Post("/sinup")
    createUser(@Body() dto:CreateUserDto){
        console.log(dto)
    }
}
