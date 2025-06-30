package com.samridhi.dao.general.baseclassdao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.dao.staffs.staffbasicdetails.StaffBasicDetails;
import com.samridhi.exception.DaoException;



public class BaseClassDao {
	private static final long serialVersionUID = 1L;
	private static final Logger log = Logger.getLogger(BaseClassDao.class);
	//create=======================================
		String activestatus="active";
		
		public BaseClassBean create(BaseClassBean bb)   { // Declare throws SQLException for better error propagation
	        Connection c = null;
	        PreparedStatement ps = null;
	        BaseClassBean createdBean = new BaseClassBean(); // Name it createdBean for clarity

	        try {
	            c = new DbCon().getconnection(); // Get connection
           
	            String sql = "insert into baseclasses(baseclassname) values(?)";
	            ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS); // This is key for retrieving auto-generated IDs

	            ps.setString(1, bb.getBaseclassname());
	            int affectedRows = ps.executeUpdate();

	            if (affectedRows == 0) {
	                //throw new SQLException("Creating baseclass failed, no rows affected.");
	                log.error("Creating baseclass failed, no rows affected ");
	            }

	            // Retrieve the auto-generated 'claid'
	            try (ResultSet generatedKeys = ps.getGeneratedKeys()) {
	                if (generatedKeys.next()) {
	                    createdBean.setClaid(String.valueOf(generatedKeys.getInt(1))); // Assuming claid is an int and the first generated key
	                } else {
	                    //throw new SQLException("Creating baseclass failed, no ID obtained.");
	                	log.error("Creating baseclass failed, no ID obtained.");
	                }
	            }

	            createdBean.setBaseclassname(bb.getBaseclassname()); // Set the name from the input bean

	        } catch (SQLException e) {
	        	
	            //System.err.println("Database error during baseclass creation: " + e.getMessage()); // Use System.err for errors
	        	log.error("SQL Exception is "+e);
	        	
	        } finally {
	            
	            try {
	                if (ps != null) {
	                    ps.close();
	                }
	            } catch (SQLException e) {
	                System.err.println("Error closing PreparedStatement: " + e.getMessage());
	            }
	            if (c != null) {
				    
				    new DbCon().closeConnection(c);
				  }
	        }
	        return createdBean;
	    }

		// get 
		/*public BaseClassBean get(String baseClassNameParam)  { // Renamed parameter for clarity
	        BaseClassBean bbean = null; // Initialize to null, will be populated if found
       
	        try (Connection c = new DbCon().getconnection(); // Get connection
	             PreparedStatement ps = c.prepareStatement("select baseclassname from baseclasses where baseclassname = ?")) {
	           

	            ps.setString(1, baseClassNameParam); // Set the parameter

	            try (ResultSet rs = ps.executeQuery()) {
	                if (rs.next()) { 
	                    bbean = new BaseClassBean();
	                    
	                    bbean.setBaseclassname(rs.getString("baseclassname"));
	                    }
	                }

	        } catch (SQLException e) {
	            log.error("Database error during baseclass retrieval for '" + baseClassNameParam + "': "+e);
	        }
	        return bbean; 
	    }*/
				
		public boolean updateBaseClassNameDetails(BaseClassBean cb) {
			
			Connection c = null;
			PreparedStatement ps = null;
			boolean updateSuccessfulm = false;
			String employeeid = cb.getClaid();
			BaseClassBean sbean = null;
			try {
				sbean = new BaseClassBean();
				c = new DbCon().getconnection();
				ps = c.prepareStatement("update baseclasses set baseclassname=? where claid=?");
				c.setAutoCommit(false);
				ps.setString(1, cb.getBaseclassname());
				ps.setString(2, employeeid);
				int rowsAffected=ps.executeUpdate();
				if (rowsAffected > 0) {
					updateSuccessfulm=true;
					
					c.commit();
					sbean.setBaseclassname(cb.getBaseclassname());
					}
				else {
	                c.rollback(); 
	                updateSuccessfulm=false;
	                 }
			} catch (SQLException e) {
	            log.error("SQL Error during class name details update for class id: " + employeeid, e);
	            try {
	                if (c != null && !c.isClosed()) {
	                    log.info("Attempting rollback for class id: " + employeeid);
	                    c.rollback();
	                }
	            } catch (SQLException rollbackEx) {
	                log.error("Error during rollback for class id: " + employeeid, rollbackEx);
	            }
	            // Wrap the SQLException in a custom DAO exception and re-throw it
	            throw new DaoException("Database error occurred while updating class details for ID: " + employeeid, e);

	       
				}finally {
				            new DbCon().closeConnection(c);
				        
			}
			return updateSuccessfulm;
			}
		
		
		public boolean deleteBaseClassName(BaseClassBean sb) {
	        boolean deletionSuccessful = false; // Initialize status to false
	        Connection connection = new DbCon().getconnection();
	        String claid = sb.getClaid();
	        int rowsAffected = 0;

	        // Basic validation for the ID
	        if (claid == null || claid.trim().isEmpty()) {
	            log.warn("DAO: Attempt to delete class name with null or empty ID. Returning false.");
	            // No exception thrown, just log and return false
	            return false;
	        }

	        // Use try-with-resources for automatic closing of Connection and PreparedStatement
	        try (
	             PreparedStatement ps = connection.prepareStatement("delete from baseclasses where claid = ?")) {

	            connection.setAutoCommit(false); // Start transaction

	            ps.setString(1, claid);
	            rowsAffected = ps.executeUpdate(); // Execute delete

	            if (rowsAffected > 0) {
	                connection.commit(); // Commit transaction if successful
	                log.info("DAO: Successfully deleted class name with ID: " + claid);
	                deletionSuccessful = true; // Set flag to true on success
	            } else {
	                connection.rollback(); // Rollback if no rows were affected (ID not found)
	                log.warn("DAO: No class name found with ID: " + claid + " for deletion. Rolling back and returning false.");
	                // deletionSuccessful remains false
	            }

	        } catch (SQLException e) {
	            // Log the SQL exception details
	            log.error("DAO: Database error during deletion of Class name with ID: " + claid + ". Error: " + e.getMessage(), e);
	            try {
	                // Attempt rollback on error
	                if (e.getSQLState() != null && connection != null && !connection.getAutoCommit()) {
	                     connection.rollback();
	                }
	            } catch (SQLException rollbackEx) {
	                log.error("DAO: Error during rollback after failed deletion of class name with ID: " + claid + ". Error: " + rollbackEx.getMessage(), rollbackEx);
	            }
	            // deletionSuccessful remains false
	        } catch (Exception e) {
	            // Catch any other unexpected exceptions
	            log.error("DAO: An unexpected error occurred while deleting class name with ID: " + claid + ". Error: " + e.getMessage(), e);
	            // deletionSuccessful remains false
	        }

	        return deletionSuccessful; // Return the final status
	    }
				/*public List<BaseClassBean> getAllBaseClassesList(BaseClassBean bb) {
			        List<BaseClassBean> baseClasses = new ArrayList<>();
			        String sql = "select claid, baseclassname from baseclasses";

			        // Check if a filter criterion is provided in the input bean
			        boolean hasClaidFilter = bb != null && bb.getClaid() != null && !bb.getClaid().isEmpty();

			        if (hasClaidFilter) {
			            sql += " where claid = ?"; // Add WHERE clause for filtering
			        }

			        try (Connection cn = new DbCon().getconnection();
			             PreparedStatement s = cn.prepareStatement(sql)) {

			            if (hasClaidFilter) {
			                s.setString(1, bb.getClaid()); // Set the parameter for the WHERE clause
			            }

			            

			            try (ResultSet rs = s.executeQuery()) { // ResultSet also needs to be in try-with-resources
			                // cn.commit(); // Only if setAutoCommit(false) was used for read, but generally not for SELECT

			                while (rs.next()) {
			                    BaseClassBean currentBb = new BaseClassBean();
			                    currentBb.setClaid(rs.getString("claid"));
			                    currentBb.setBaseclassname(rs.getString("baseclassname"));
			                    baseClasses.add(currentBb);
			                }
			            } 
			        } catch (SQLException e) {
			        	log.error("Error retrieving base classes: " + e.getMessage());
			           
			        }
			        return baseClasses;
			    }*/
		
		 public List<BaseClassBean> getAllBaseClassesList(BaseClassBean bb) {
		        List<BaseClassBean> baseClasses = new ArrayList<>();
		        StringBuilder sqlBuilder = new StringBuilder("select claid, baseclassname from baseclasses");
		        List<String> conditions = new ArrayList<>();
		        List<Object> parameters = new ArrayList<>();

		        if (bb != null) {
		            if (bb.getClaid() != null && !bb.getClaid().isEmpty()) {
		                conditions.add("claid = ?");
		                parameters.add(bb.getClaid());
		            }
		            if (bb.getBaseclassname() != null && !bb.getBaseclassname().isEmpty()) {
		                conditions.add("baseclassname like ?"); // Using LIKE for partial matches
		                parameters.add("%" + bb.getBaseclassname() + "%"); // Wildcards for LIKE
		            }
		        }

		        if (!conditions.isEmpty()) {
		            sqlBuilder.append(" where ").append(String.join(" and ", conditions));
		        }

		        try (Connection cn = new DbCon().getconnection();
		             PreparedStatement s = cn.prepareStatement(sqlBuilder.toString())) {

		            // Set parameters based on the collected list
		            for (int i = 0; i < parameters.size(); i++) {
		                s.setObject(i + 1, parameters.get(i));
		            }

		            try (ResultSet rs = s.executeQuery()) {
		                while (rs.next()) {
		                    BaseClassBean currentBb = new BaseClassBean();
		                    currentBb.setClaid(rs.getString("claid"));
		                    currentBb.setBaseclassname(rs.getString("baseclassname"));
		                    baseClasses.add(currentBb);
		                }
		            }
		        } catch (SQLException e) {
		            System.err.println("Error retrieving base classes with filter: " + e.getMessage());
		            e.printStackTrace();
		        }
		        return baseClasses;
		    }

				
		 public List<BaseClassBean> getBaseClassesNotInAnyActiveAcademicYear() {
		        List<BaseClassBean> resultClasses = new ArrayList<>();
		        Connection connection = null;
		        PreparedStatement preparedStatement = null;
		        ResultSet resultSet = null;

		        String activeStatus = "active";

		        // SQL: Select base classes whose 'claid' is NOT present in 'classacademic'
		        // where the 'acadid' from 'classacademic' is associated with an 'active' academicyear.
		        String sql = "select bc.claid, bc.baseclassname " +
		                     "from baseclasses bc " +
		                     "where bc.claid not in (" +
		                     "    select ca.claid from classacademic ca " +
		                     "    join academicyear ay on ca.acadid = ay.acadid " +
		                     "    where ca.status = ? and ay.status = ?" + // Assuming both 'classacademic' and 'academicyear' entries need to be active
		                     ")";

		        try {
		            connection = new DbCon().getconnection();// Get connection from your manager

		            preparedStatement = connection.prepareStatement(sql);
		            preparedStatement.setString(1, activeStatus); // Parameter for classacademic.status
		            preparedStatement.setString(2, activeStatus); // Parameter for academicyear.status

		            resultSet = preparedStatement.executeQuery();

		            while (resultSet.next()) {
		                BaseClassBean baseClass = new BaseClassBean();
		                baseClass.setClaid(resultSet.getString("bc.claid")); // Ensure your BaseClassBean has setSetclaid
		                baseClass.setBaseclassname(resultSet.getString("bc.baseclassname"));
		                resultClasses.add(baseClass);
		            }

		        } catch (SQLException e) {
		            log.error("SQL Error retrieving base classes not in any active academic year: {}"+ e.getMessage());
		            // Re-throw as a custom DAO exception or a runtime exception for service layer to handle
		            throw new RuntimeException("Failed to retrieve base classes not in active academic years.", e);
		        } finally {
		            // Close resources safely in reverse order of creation
		            closeResources(resultSet, preparedStatement, connection);
		        }
		        return resultClasses;
		    }

		
		 
		 
		    // Helper method to close JDBC resources safely
		    private void closeResources(ResultSet rs, PreparedStatement ps, Connection conn) {
		        try {
		            if (rs != null) rs.close();
		        } catch (SQLException e) {
		            log.error("Error closing ResultSet: {}"+ e.getMessage());
		        }
		        try {
		            if (ps != null) ps.close();
		        } catch (SQLException e) {
		            log.error("Error closing PreparedStatement: {}"+ e.getMessage());
		        }
		        if (conn != null)  new DbCon().closeConnection(conn); // Use the manager's close method
		    }
				
		    public BaseClassBean getAlreadyAssignedClassDetails(String classIdValue,String staffIdValue)  { // Renamed parameter for clarity
		        BaseClassBean bbean = null; // Initialize to null, will be populated if found
	       
		        try (Connection c = new DbCon().getconnection(); // Get connection
		             PreparedStatement ps = c.prepareStatement("select ca.acadid, ca.staffid, ca.claid from classacademic ca "
		             		+ "join academicyear ay on ca.acadid = ay.acadid where ca.staffid = ? and ca.claid = ? and ay.status = ?")) {
		            	

		             // Set the parameter
		           
		            ps.setString(1, staffIdValue);
		            ps.setString(2, classIdValue);
		            ps.setString(3, activestatus);
		            try (ResultSet rs = ps.executeQuery()) {
		                if (rs.next()) { 
		                    bbean = new BaseClassBean();
		                    
		                    bbean.setAcadid(rs.getString("acadid"));
		                    }
		                }

		        } catch (SQLException e) {
		            log.error("Database error during academic class and staff assigned retrieval for '" + classIdValue + " "+staffIdValue+"': "+e);
		        }
		        return bbean; 
		    }

				/*public BaseClassBean updatestaffcategoryName(BaseClassBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				BaseClassBean sbean=null;
				try {
					sbean=new BaseClassBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update staffcategory set category=?,description=?,status=? where claid=?");
					ps.setString(1, cb.getStaffcategory());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getclaid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setclaid(cb.getclaid());
					
				} catch (SQLException e) {
					e.printStackTrace();
					
					try{
						c.rollback();
					}
					catch(SQLException e1)
					{
						System.out.println(e1.getMessage());
					}
				}
				finally{
					
					DbCon dc=new DbCon();
					 dc.closeConnection(c);
					 try {
					 c.close();
					 ps.close();
					  }
					catch (SQLException e)
					 {
					System.out.println("Error"+e);	 
					 }
					}
						return sbean; 
				}
				
		
				public BaseClassBean deletestaffcategoryName(BaseClassBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					BaseClassBean sbean=null;
					String claid=sb.getclaid();
					try {
						sbean=new BaseClassBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from staffcategory where claid=?");
						ps.setString(1,claid);
						ps.executeUpdate();
						c.commit();
						sbean.setclaid(claid);
						} 
					catch (SQLException e) {

						e.printStackTrace();
						try{
							c.rollback();
						}
						catch(SQLException e1)
						{
							System.out.println(e1.getMessage());
						}
					}
					
					finally{
						
						DbCon dc=new DbCon();
						 dc.closeConnection(c);
					try{
						 ps.close();
						 c.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
					}
					return sbean;
					}*/

								
				
}
