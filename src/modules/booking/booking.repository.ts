import { pool } from "../../config/db";
import { BOOKING_COLUMNS, BookingStatus, IBooking, IUserBooking } from "./booking.interface";

const createBooking = async (payload:{
    event_id:number;
    attendee_id:number;
    tickets_booked:number;
}): Promise<IBooking | null> =>{
const {event_id,attendee_id,tickets_booked } = payload;
const client = await pool.connect()
try{
    await client.query("BEGIN")
    const eventResult = await client.query<{price:string}>(
         `UPDATE events
       SET available_seats = available_seats - $1, updated_at = NOW()
       WHERE id = $2 AND available_seats >= $1
       RETURNING price`, [tickets_booked, event_id],
    );
    const event = eventResult.rows[0];
    if(!event){
        await client.query("ROLLBACK");
        return null;
    }
    const bookResult = await client.query<IBooking>(
        `INSERT INTO bookings (event_id, attendee_id,tickets_booked,total_price,status)
        VALUES ($1, $2, $3, $4::numeric * $3::int, 'confirmed')
        RETURNING ${BOOKING_COLUMNS}`,
        [event_id, attendee_id,tickets_booked, event.price]
    );
    await client.query("COMMIT");
    return bookResult.rows[0]!;
}
catch(error){
    await client.query("ROLLBACK")
    throw error
}
finally{
    client.release()
}

}

type UserBookingRow ={
    id:number;
    event_id:number;
    event_title:string;
    event_date:Date;
    event_location:string;
    tickets_booked:string;
    total_price:string;
    status: BookingStatus;
    created_at:Date;
}

const findBookingsByAttendeeId = async (attendee_id:number): Promise<IUserBooking[]> =>{
    const result =await pool.query<UserBookingRow>(
        `SELECT b.id, e.id AS event_id , e.title AS event_title, e.date AS event_date, 
        e.location AS event_location, b.tickets_booked, b.total_price, b.status, b.created_at FROM bookings b JOIN events e ON e.id = b.event_id
        WHERE b.attendee_id = $1 ORDER BY b.created_at DESC`,[attendee_id],

    );

    return result.rows.map((row)=>({
        id:row.id,
        event:{
            id:row.event_id,
            title:row.event_title,
            date:row.event_date,
            location:row.event_location,
        },
        tickets_booked:Number(row.tickets_booked), 
        total_price: row.total_price,
        status :row.status,
        created_at:row.created_at,
    }))
};

const findBookingById = async (id:number): Promise<IBooking | null> =>{
     const result =await pool.query<IBooking>(
        `SELECT ${BOOKING_COLUMNS} FROM bookings WHERE id = $1`,[id],
     );
     return result.rows[0] ??  null;
};

const cancelBooking = async (id:number): Promise<IBooking | null> =>{
    const client = await pool.connect()
    try{
    await client.query("BEGIN")
     const bookResult = await client.query<IBooking>(
        `UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 AND status ='confirmed' RETURNING ${BOOKING_COLUMNS} `,
       [id],
    );
   
    const booking = bookResult.rows[0]
    if(!booking ){
        await client.query('ROLLBACK');
        return null
    }
    await client.query(
        `UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2`,
        [booking.tickets_booked, booking.event_id],
    );
    await client.query("COMMIT");
    return booking;
}
catch(err){
    await client.query('ROLLBACK');
    throw err
}
finally{
    client.release()
}
    

};

export const bookingRepository ={
    createBooking,
    findBookingById,
    findBookingsByAttendeeId,
    cancelBooking,
}