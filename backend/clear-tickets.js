const { MongoClient } = require('mongodb');

async function clearTickets() {
  const client = new MongoClient('mongodb://localhost:27017');
  
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB server');
    
    const db = client.db('event-checkin');
    
    // Count documents before deletion
    const ticketCountBefore = await db.collection('tickets').countDocuments();
    console.log(`Tickets before clearing: ${ticketCountBefore}`);
    
    // Clear all tickets
    const result = await db.collection('tickets').deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} tickets`);
    
    // Count documents after deletion
    const ticketCountAfter = await db.collection('tickets').countDocuments();
    console.log(`Tickets after clearing: ${ticketCountAfter}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

clearTickets();