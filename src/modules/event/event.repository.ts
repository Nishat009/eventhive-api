import { pool } from "../../config/db";
import { CreateEventPayload, EVENT_COLUMNS, IEvent, IEventWithOrganizer, UpdateEventPayload } from "./event.interface";

const createEvent = async(payload: CreateEventPayload & {organizer_id: number},): Promise<IEvent> => {
    const { title, description, category, date, location, total_seats, price, organizer_id } = payload;
    const result = await pool.query<IEvent>(`INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8) RETURNING ${EVENT_COLUMNS}`, [title, description, category, date, location, total_seats, price, organizer_id]);
    return result.rows[0];
};

const findAllEvents =async (search:string): Promise<IEvent[]> => {
    if(search){
        const result = await pool.query<IEvent>(`SELECT ${EVENT_COLUMNS} FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`, [`%${search}%`]);
        return result.rows;
    }
    const result = await pool.query<IEvent>(`SELECT ${EVENT_COLUMNS} FROM events ORDER BY created_at DESC`);
    return result.rows;
}

const findEventById = async (id: number): Promise<IEvent | null> => {
    const result = await pool.query<IEvent>(`SELECT ${EVENT_COLUMNS} FROM events WHERE id = $1`, [id]);
    return result.rows[0] || null;
}

const findEventWithOrganizerById = async (id: number): Promise<IEventWithOrganizer | null> => {
    const result = await pool.query<IEventWithOrganizer>(`SELECT e.id, e.title, e.description, e.category, e.date, e.location, e.total_seats, e.available_seats, e.price, e.organizer_id, json_build_object('id', u.id, 'name', u.name, 'email', u.email) AS organizer, e.created_at, e.updated_at FROM events e JOIN users u ON u.id = e.organizer_id WHERE e.id = $1`, [id]);
    return result.rows[0] || null;
}

const getConfirmedTicketsSold =async (event_id: number): Promise<number> => {
    const result = await pool.query<{sold: number}>(`SELECT COALESCE(SUM(tickets_booked), 0):: int AS sold FROM bookings WHERE event_id = $1 AND status = 'confirmed'`, [event_id]);
    return result.rows[0].sold;
}

const ALLOWED_FIELDS =[
    "title",
    "description",
    "category",
    "date",
    "location",
    "total_seats",
    "price",
] as const;

const updateEvent =async (
    id:number,
    field: UpdateEventPayload,
    available_seats ?: number,

): Promise<IEvent> => {
    const setParts: string[]=[];
    const values: unknown[]=[];
for(const column of ALLOWED_FIELDS){
    const value =field[column];
    if(value !== undefined){
        values.push(value)
        setParts.push(`${column} = $${values.length}`);
    }
}

if(available_seats !== undefined){
    values.push(available_seats);
    setParts.push(`available_seats = $${values.length}`);
}
setParts.push("updated_at  = NOW()");
values.push(id);
const result = await pool.query<IEvent>(
    `UPDATE events
     SET ${setParts.join(", ")}
     WHERE id = $${values.length}
     RETURNING ${EVENT_COLUMNS}`,
    values,
  );
  return result.rows[0]!;
};

const hasConfirmedBookings = async (event_id:number): Promise<boolean>=>{
    const result = await pool.query<{exists: boolean}>(`SELECT EXISTS (SELECT 1 FROM bookings WHERE event_id = $1 AND status = 'confirmed') AS exists`,
        [event_id],
    );
    return result.rows[0]?.exists ?? false;
};

const deleteEvent  = async (id:number): Promise<void>=>{
     await pool.query("DELETE FROM events WHERE id = $1", [id]);
};

export const eventRepository = {
    createEvent,
    findAllEvents,
    findEventById,
    findEventWithOrganizerById,
    getConfirmedTicketsSold,
    updateEvent,
    hasConfirmedBookings,
    deleteEvent
}