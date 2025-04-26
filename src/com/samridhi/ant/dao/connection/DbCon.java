package com.samridhi.ant.dao.connection;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

import org.apache.log4j.Logger;

public class DbCon {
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
				String uniCode="useUnicode=true&allowPublicKeyRetrieval=true&characterEncoding=UTF-8&useSSL=false";
				c=DriverManager.getConnection("jdbc:mysql://localhost:3306/samridhi?"+uniCode,"root","admin123*");//3309
			} catch (SQLException e) {
				//printSQLException(e);
				log.info(e);
				log.error(e.getMessage());
				//e.printStackTrace();
			}
			/*finally{
				try {
				if(c!=null)
				{
				 c.close();
				}
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);
				 }
				 }*/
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
			try {
				if(cn!=null)
				{
					cn.close();	
				}
				
			} catch (SQLException e) {
				
				log.error(e.getMessage());
			}
			
		}
		
		
		
	}

