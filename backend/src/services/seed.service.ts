import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket, TicketDocument, TicketType } from '../schemas/ticket.schema';
import * as QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Ticket.name) private ticketModel: Model<TicketDocument>,
  ) {}

  async seedTickets(): Promise<void> {
    const existingTickets = await this.ticketModel.countDocuments();
    if (existingTickets > 0) {
      console.log('Tickets already exist. Skipping seeding.');
      return;
    }

    console.log('No tickets found. Seeding database with sample data...');

    const sampleTickets = [
      // Original data
      { customerName: 'John Doe', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Jane Smith', ticketType: TicketType.STANDARD, quantity: 2, price: 75 },
      { customerName: 'Mike Johnson', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Sarah Wilson', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      { customerName: 'David Brown', ticketType: TicketType.BUNDLE_OFFER, quantity: 4, price: 50 },
      { customerName: 'Emily Davis', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Chris Anderson', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Lisa Martinez', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Robert Taylor', ticketType: TicketType.EARLY_BIRD, quantity: 2, price: 60 },
      { customerName: 'Amanda Clark', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Kevin Lee', ticketType: TicketType.BUNDLE_OFFER, quantity: 3, price: 50 },
      { customerName: 'Nicole White', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Jason Garcia', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Rachel Thompson', ticketType: TicketType.STANDARD, quantity: 2, price: 75 },
      { customerName: 'Mark Rodriguez', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      
      // Additional dummy data
      { customerName: 'Alice Johnson', ticketType: TicketType.VIP, quantity: 2, price: 150 },
      { customerName: 'Bob Smith', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Carol Williams', ticketType: TicketType.STUDENT, quantity: 3, price: 25 },
      { customerName: 'Daniel Brown', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      { customerName: 'Eva Davis', ticketType: TicketType.BUNDLE_OFFER, quantity: 2, price: 50 },
      { customerName: 'Frank Miller', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Grace Wilson', ticketType: TicketType.STANDARD, quantity: 4, price: 75 },
      { customerName: 'Henry Moore', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Ivy Taylor', ticketType: TicketType.EARLY_BIRD, quantity: 2, price: 60 },
      { customerName: 'Jack Anderson', ticketType: TicketType.BUNDLE_OFFER, quantity: 5, price: 50 },
      { customerName: 'Kate Thomas', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Liam Jackson', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Mia White', ticketType: TicketType.STUDENT, quantity: 2, price: 25 },
      { customerName: 'Noah Harris', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      { customerName: 'Olivia Martin', ticketType: TicketType.BUNDLE_OFFER, quantity: 3, price: 50 },
      { customerName: 'Paul Thompson', ticketType: TicketType.VIP, quantity: 2, price: 150 },
      { customerName: 'Quinn Garcia', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Ruby Martinez', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Steve Robinson', ticketType: TicketType.EARLY_BIRD, quantity: 4, price: 60 },
      { customerName: 'Tina Clark', ticketType: TicketType.BUNDLE_OFFER, quantity: 2, price: 50 },
      { customerName: 'Uma Lewis', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Victor Lee', ticketType: TicketType.STANDARD, quantity: 3, price: 75 },
      { customerName: 'Wendy Walker', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Xavier Hall', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      { customerName: 'Yara Allen', ticketType: TicketType.BUNDLE_OFFER, quantity: 6, price: 50 },
      { customerName: 'Zack Young', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Anna King', ticketType: TicketType.STANDARD, quantity: 2, price: 75 },
      { customerName: 'Ben Wright', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Cara Hill', ticketType: TicketType.EARLY_BIRD, quantity: 3, price: 60 },
      { customerName: 'Dan Green', ticketType: TicketType.BUNDLE_OFFER, quantity: 4, price: 50 },
      { customerName: 'Ella Scott', ticketType: TicketType.VIP, quantity: 1, price: 150 },
      { customerName: 'Fred Baker', ticketType: TicketType.STANDARD, quantity: 1, price: 75 },
      { customerName: 'Gina Adams', ticketType: TicketType.STUDENT, quantity: 2, price: 25 },
      { customerName: 'Harry Nelson', ticketType: TicketType.EARLY_BIRD, quantity: 1, price: 60 },
      { customerName: 'Iris Carter', ticketType: TicketType.BUNDLE_OFFER, quantity: 5, price: 50 },
      { customerName: 'Jake Mitchell', ticketType: TicketType.VIP, quantity: 2, price: 150 },
      { customerName: 'Kara Perez', ticketType: TicketType.STANDARD, quantity: 3, price: 75 },
      { customerName: 'Leo Roberts', ticketType: TicketType.STUDENT, quantity: 1, price: 25 },
      { customerName: 'Maya Turner', ticketType: TicketType.EARLY_BIRD, quantity: 2, price: 60 },
      { customerName: 'Nina Phillips', ticketType: TicketType.BUNDLE_OFFER, quantity: 3, price: 50 },
    ];

    for (const ticketData of sampleTickets) {
      const referenceNumber = uuidv4();
      const qrCode = await QRCode.toDataURL(referenceNumber);
      const totalRevenue = ticketData.price * ticketData.quantity;

      const ticket = new this.ticketModel({
        referenceNumber,
        customerName: ticketData.customerName,
        ticketType: ticketData.ticketType,
        qrCode,
        quantity: ticketData.quantity,
        price: ticketData.price,
        totalRevenue,
        checkedIn: false,
      });

      await ticket.save();
    }

    console.log('Sample tickets seeded successfully');
  }
  
  // New method to force reseeding
  async reseedTickets(): Promise<void> {
    console.log('Clearing existing tickets...');
    await this.ticketModel.deleteMany({});
    
    console.log('Reseeding database with sample data...');
    await this.seedTickets();
  }
}