import mysql from "mysql2/promise";

let pool;

export async function getConnection() {
  if (!pool) {
    try {
      pool = mysql.createPool({
        host: "localhost", 
        port: 3306,
        user: "root",
        password: "root",
        database: "schooldb",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        connectTimeout: 10000, 
      });

      // Testing the connection
      const testConn = await pool.getConnection();
      console.log('Successfully connected to the database');
      testConn.release();
      
    } catch (error) {
      console.error('Database connection failed:', error);
      throw new Error(`Database connection failed: ${error.message}`);
    }
  }
  
  try {
    const connection = await pool.getConnection();
    return connection;
  } catch (error) {
    console.error('Error getting connection from pool:', error);
    throw new Error(`Failed to get database connection: ${error.message}`);
  }
}


export async function testConnection() {
  try {
    const conn = await getConnection();
    const [rows] = await conn.query('SELECT 1 as test');
    await conn.release();
    console.log('Database test query successful:', rows);
    return true;
  } catch (error) {
    console.error('Database test query failed:', error);
    return false;
  }
}
