# Admin User Setup Guide

This document explains how to set up admin users in the MelodyPass application.

## Current Mock Implementation

In the current frontend mock implementation:
- Admin login is available with the following credentials:
  - Email: `admin@melodypass.com`
  - Password: `admin123`

## Adding New Admins in Production

To properly add new admin users in a production environment, you would need to implement backend functionality. Here's what would be required:

### 1. Backend Implementation

Create a new NestJS module for user management:

```bash
# Generate the module
nest generate module users
nest generate controller users
nest generate service users
```

### 2. User Schema

Create a user schema in `src/schemas/user.schema.ts`:

```typescript
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Schema()
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ default: 'user' })
  role: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
```

### 3. User DTOs

Create DTOs in `src/dto/user.dto.ts`:

```typescript
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsNotEmpty()
  role: string;
}

export class LoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  password: string;
}
```

### 4. Update AppModule

Add the Users module to `src/app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketsController } from './controllers/tickets.controller';
import { TicketsService } from './services/tickets.service';
import { SeedService } from './services/seed.service';
import { Ticket, TicketSchema } from './schemas/ticket.schema';
import { User, UserSchema } from './schemas/user.schema';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot('mongodb://localhost:27017/event-checkin'),
    MongooseModule.forFeature([
      { name: Ticket.name, schema: TicketSchema },
      { name: User.name, schema: UserSchema }
    ]),
  ],
  controllers: [AppController, TicketsController],
  providers: [AppService, TicketsService, SeedService],
})
export class AppModule {}
```

### 5. Users Service

Create the service in `src/services/users.service.ts`:

```typescript
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schemas/user.schema';
import { CreateUserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.userModel.findOne({ email }).exec();
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }
}
```

### 6. Authentication Controller

Create a new controller in `src/controllers/auth.controller.ts`:

```typescript
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto, LoginDto } from '../dto/user.dto';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    // Only allow admins to create other admins
    if (createUserDto.role === 'admin') {
      // In a real app, you would verify the requesting user is an admin
      // This is a simplified example
    }
    
    const user = await this.usersService.create(createUserDto);
    return { 
      message: 'User created successfully', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    };
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.usersService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    
    if (!user) {
      return { message: 'Invalid credentials' };
    }
    
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    };
  }
}
```

### 7. Admin Management Endpoint

Add an endpoint for admin management in `src/controllers/users.controller.ts`:

```typescript
import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/user.dto';
import { AuthGuard } from '../guards/auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Post('admin')
  async createAdmin(@Body() createUserDto: CreateUserDto) {
    // Ensure the role is set to admin
    createUserDto.role = 'admin';
    const user = await this.usersService.create(createUserDto);
    return { 
      message: 'Admin created successfully', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    };
  }
}
```

## Frontend Integration

To connect the frontend to these backend endpoints:

1. Update the AuthContext to make real API calls instead of mock data
2. Replace the mock login/signup functions with actual HTTP requests
3. Use environment variables for API endpoints

Example of updated login function in AuthContext:

```javascript
const login = async (email, password) => {
  try {
    setLoading(true);
    setError(null);
    
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // Store token and user data in localStorage
      localStorage.setItem('melodypass_token', data.access_token);
      localStorage.setItem('melodypass_user', JSON.stringify(data.user));
      
      setUser(data.user);
      return { success: true };
    } else {
      throw new Error(data.message || 'Login failed');
    }
  } catch (err) {
    setError(err.message);
    return { success: false, error: err.message };
  } finally {
    setLoading(false);
  }
};
```

## Security Considerations

1. Always hash passwords before storing them
2. Use JWT tokens for authentication
3. Implement proper role-based access control
4. Validate and sanitize all user inputs
5. Use HTTPS in production
6. Implement rate limiting for authentication endpoints
7. Add proper error handling without revealing sensitive information

## Default Admin User

For initial setup, you might want to create a default admin user through a seed script or direct database insertion:

```javascript
// Example of creating a default admin user directly in MongoDB
db.users.insertOne({
  name: "Default Admin",
  email: "admin@melodypass.com",
  password: "$2b$10$example_hashed_password", // Use bcrypt to hash the password
  role: "admin",
  createdAt: new Date()
});
```

Remember to change the default admin password after first login.