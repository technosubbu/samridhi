package com.samridhi.dao.connection;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

import org.apache.log4j.Logger;

public class DbCon {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DbCon.class);
	
		public Connection getconnection()
		{
			
			Connection c=null;
			try {
				Class.forName("com.mysql.cj.jdbc.Driver");
				
			} catch (ClassNotFoundException e1) {
				
				e1.printStackTrace();
			}
			
			try {
				String uniCode="useUnicode=true&allowPublicKeyRetrieval=true&characterEncoding=utf8&useSSL=false";
				c=DriverManager.getConnection("jdbc:mysql://localhost:3306/samridhi?"+uniCode,"root","admin123*");//3309
			} catch (SQLException e) {
				//printSQLException(e);
				log.info(e);
				log.error(e.getMessage());
				//e.printStackTrace();
			}
			
			return c;
		
			}

	
		@SuppressWarnings("unused")
		private void printSQLException(SQLException ex) {
			 for (Throwable e: ex) {
		            if (e instanceof SQLException) {
		                e.printStackTrace(System.err);
		                
		                System.err.println("SQLState: " + ((SQLException) e).getSQLState());
		                System.err.println("Error Code: " + ((SQLException) e).getErrorCode());
		                System.err.println("Message: " + e.getMessage());
		                Throwable t = ex.getCause();
		                while (t != null) {
		                  //  System.out.println("Cause: " + t);
		                    t = t.getCause();
		                }
		            }
		}
			 
			 
		}
		
		public void closeConnection(Connection cn) {
	        if (cn != null) {
	            try {
	                cn.close();
	                log.info("Database connection closed successfully.");
	            } catch (SQLException e) {
	                log.error("Error closing the database connection: " + e.getMessage(), e);
	            }
	        }
	    }
		
		
	}

