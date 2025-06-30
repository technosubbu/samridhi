package com.samridhi.dao.general.staffcategory;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;






import org.apache.log4j.Logger;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.exception.DaoException;
public class StaffCategoryDao {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(StaffCategoryDao.class);
	
	//create=======================================
		
	
	public StaffCategoryBean create(StaffCategoryBean bb) 
	{
	Connection c = null;
    PreparedStatement ps = null;
    StaffCategoryBean createdBean = new StaffCategoryBean(); // Name it createdBean for clarity

    try {
        c = new DbCon().getconnection(); // Get connection
   
        String sql = "insert into staffcategory(category,description,status) values(?,?,?)";
        ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS); // This is key for retrieving auto-generated IDs
        ps.setString(1, bb.getStaffcategory());
        ps.setString(2, bb.getDescription());
        ps.setString(3, bb.getStatus());
        int affectedRows = ps.executeUpdate();

        if (affectedRows == 0) {
            //throw new SQLException("Creating baseclass failed, no rows affected.");
            log.error("Creating Staff Category failed, no rows affected ");
        }

        // Retrieve the auto-generated 'claid'
        try (ResultSet generatedKeys = ps.getGeneratedKeys()) {
            if (generatedKeys.next()) {
                createdBean.setStcatid(String.valueOf(generatedKeys.getInt(1))); // Assuming claid is an int and the first generated key
            } else {
                //throw new SQLException("Creating baseclass failed, no ID obtained.");
            	log.error("Creating Staff Category failed, no ID obtained.");
            }
        }

        createdBean.setStaffcategory(bb.getStaffcategory()); // Set the name from the input bean

    } catch (SQLException e) {
    	
        //System.err.println("Database error during baseclass creation: " + e.getMessage()); // Use System.err for errors
    	log.error("SQL Exception is "+e);
    	
    } finally {
        
        try {
            if (ps != null) {
                ps.close();
            }
        } catch (SQLException e) {
        	log.error("Error closing PreparedStatement: " + e.getMessage());
        }
        if (c != null) {
		    
		    new DbCon().closeConnection(c);
		  }
    }
    return createdBean;
}
	
	public List<StaffCategoryBean> getAllStaffCategorylist(StaffCategoryBean bb) {
        List<StaffCategoryBean> baseClasses = new ArrayList<>();
        StringBuilder sqlBuilder = new StringBuilder("select stcatid,category,description,status from staffcategory");
        List<String> conditions = new ArrayList<>();
        List<Object> parameters = new ArrayList<>();

        if (bb != null) {
            if (bb.getStcatid() != null && !bb.getStcatid().isEmpty()) {
                conditions.add("stcatid = ?");
                parameters.add(bb.getStcatid());
            }
            if (bb.getStatus() != null && !bb.getStatus().isEmpty()) {
                conditions.add("status = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStatus()); // Wildcards for LIKE
            }
            if (bb.getStaffcategory() != null && !bb.getStaffcategory().isEmpty()) {
                conditions.add("category = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStaffcategory()); // Wildcards for LIKE
            }
           /* if (bb.getAreatype() != null && !bb.getAreatype().isEmpty()) {
                conditions.add("areatype = ?"); // Using LIKE for partial matches
                parameters.add(bb.getAreatype()); // Wildcards for LIKE
            }*/
            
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
                    StaffCategoryBean currentBb = new StaffCategoryBean();
                    currentBb.setStcatid(rs.getString("stcatid"));
                    currentBb.setStaffcategory(rs.getString("category"));
                    currentBb.setDescription(rs.getString("description"));
                    currentBb.setStatus(rs.getString("status"));
                    baseClasses.add(currentBb);
                }
            }
        } catch (SQLException e) {
            log.error("Error retrieving staff category with filter: " + e.getMessage());
        }
        return baseClasses;
    }

		/*public StaffCategoryBean get(String yearcode) {
			Connection c=null;
			StaffCategoryBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<StaffCategoryBean>l=new ArrayList<StaffCategoryBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct category, description from staffcategory where category=?");
			
				s.setString(1, yearcode);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new StaffCategoryBean();
					bbean.setStaffcategory(rs.getString("category"));
					
					l.add(bbean);
				}
			}catch (SQLException e) {
				
				e.printStackTrace();
				try{
					c.rollback();
				}catch(SQLException e1)
				{
					System.out.println(e1.getMessage());
				}
				}
			finally{
				try {
				DbCon dc=new DbCon();
				 dc.closeConnection(c);
				 c.close();
				 s.close();
				 rs.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);

				 }
				 }
				return bbean;
			
		}*/
		
		//Get all Department List
				/*public List<StaffCategoryBean> getStaffcategoryList(StaffCategoryBean bb)
				{
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select stcatid,category,description,status from staffcategory");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							bb.setStcatid(rs.getString("stcatid"));
							bb.setStaffcategory(rs.getString("category"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
					
					}
					finally{
						try {
						DbCon dc=new DbCon();
						 dc.closeConnection(cn);
						 cn.close();
						 s.close();
						 rs.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						 }
					return al;
				}*/	
				
				/*public List<StaffCategoryBean> getStatusBasedstaffcategoryNameList(StaffCategoryBean bb)
				{
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select stcatid,category,description,status from staffcategory where status=?");
						s.setString(1, bb.getStatus());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							bb.setStcatid(rs.getString("stcatid"));
							bb.setStaffcategory(rs.getString("category"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+"welcome");
						
					}
					finally{
						try {
						DbCon dc=new DbCon();
						 dc.closeConnection(cn);
						 cn.close();
						 s.close();
						 rs.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						 }
					return al;
				}	
				
				public List<StaffCategoryBean> getStaffcategoryDetail(StaffCategoryBean bb) {
					List<StaffCategoryBean> list=null;
					StaffCategoryBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<StaffCategoryBean>();
						bbean=new StaffCategoryBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select stcatid,category,description, status from staffcategory where stcatid=?");
						ps.setString(1, bb.getStcatid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new StaffCategoryBean();
							bbean.setStcatid(rs.getString("stcatid"));
							bbean.setStaffcategory(rs.getString("category"));
							bbean.setDescription(rs.getString("description"));
							bbean.setStatus(rs.getString("status"));
							
							list.add(bbean);
										}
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
						 rs.close();
						 ps.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						}
					return list;
				}*/

				/*public StaffCategoryBean updatestaffcategoryName(StaffCategoryBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				StaffCategoryBean sbean=null;
				try {
					sbean=new StaffCategoryBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update staffcategory set category=?,description=?,status=? where stcatid=?");
					ps.setString(1, cb.getStaffcategory());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getStcatid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setStcatid(cb.getStcatid());
					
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
				}*/
				
	public boolean updatestaffcategoryName(StaffCategoryBean cb) {
		
		Connection c = null;
		PreparedStatement ps = null;
		boolean updateSuccessfulm = false;
		String stcatid = cb.getStcatid();
		String cateogry=cb.getStaffcategory();
		StaffCategoryBean sbean = null;
		try {
			sbean = new StaffCategoryBean();
			c = new DbCon().getconnection();
			ps = c.prepareStatement("update staffcategory set category=?,description=?,status=? where stcatid=?");
			c.setAutoCommit(false);
			ps.setString(1, cb.getStaffcategory());
			ps.setString(2, cb.getDescription());
			ps.setString(3, cb.getStatus());
			ps.setString(4, stcatid);
			int rowsAffected=ps.executeUpdate();
			if (rowsAffected > 0) {
				updateSuccessfulm=true;
				
				c.commit();
				sbean.setStaffcategory(cb.getStaffcategory());
				}
			else {
                c.rollback(); 
                updateSuccessfulm=false;
                 }
		} catch (SQLException e) {
            log.error("SQL Error during staff category details update for id: " + cateogry, e);
            try {
                if (c != null && !c.isClosed()) {
                    log.info("Attempting rollback for staff category details: " + cateogry);
                    c.rollback();
                }
            } catch (SQLException rollbackEx) {
                log.error("Error during rollback for staff category details id: " + cateogry, rollbackEx);
            }
            // Wrap the SQLException in a custom DAO exception and re-throw it
            throw new DaoException("Database error occurred while updating staff category details for ID: " + cateogry, e);

       
			}finally {
			    new DbCon().closeConnection(c);
			        
				}
		return updateSuccessfulm;
		}
	
	
		
				public boolean deletestaffcategoryName(StaffCategoryBean sb) {
			        boolean deletionSuccessful = false; // Initialize status to false
			        Connection connection = new DbCon().getconnection();
			        String stcatid = sb.getStcatid();
			        int rowsAffected = 0;

			        // Basic validation for the ID
			        if (stcatid == null || stcatid.trim().isEmpty()) {
			            log.warn("DAO: Attempt to delete staff category with null or empty ID. Returning false.");
			            // No exception thrown, just log and return false
			            return false;
			        }

			        // Use try-with-resources for automatic closing of Connection and PreparedStatement
			        try (
			             PreparedStatement ps = connection.prepareStatement("delete from staffcategory where stcatid = ?")) {

			            connection.setAutoCommit(false); // Start transaction

			            ps.setString(1, stcatid);
			            rowsAffected = ps.executeUpdate(); // Execute delete

			            if (rowsAffected > 0) {
			                connection.commit(); // Commit transaction if successful
			                log.info("DAO: Successfully deleted StaffCategory with ID: " + stcatid);
			                deletionSuccessful = true; // Set flag to true on success
			            } else {
			                connection.rollback(); // Rollback if no rows were affected (ID not found)
			                log.warn("DAO: No StaffCategory found with ID: " + stcatid + " for deletion. Rolling back and returning false.");
			                // deletionSuccessful remains false
			            }

			        } catch (SQLException e) {
			            // Log the SQL exception details
			            log.error("DAO: Database error during deletion of StaffCategory with ID: " + stcatid + ". Error: " + e.getMessage(), e);
			            try {
			                // Attempt rollback on error
			                if (e.getSQLState() != null && connection != null && !connection.getAutoCommit()) {
			                     connection.rollback();
			                }
			            } catch (SQLException rollbackEx) {
			                log.error("DAO: Error during rollback after failed deletion of StaffCategory with ID: " + stcatid + ". Error: " + rollbackEx.getMessage(), rollbackEx);
			            }
			            // deletionSuccessful remains false
			        } catch (Exception e) {
			            // Catch any other unexpected exceptions
			            log.error("DAO: An unexpected error occurred while deleting StaffCategory with ID: " + stcatid + ". Error: " + e.getMessage(), e);
			            // deletionSuccessful remains false
			        }

			        return deletionSuccessful; // Return the final status
			    }
			

				
				
				//Get staff basic details List
				
				public List<StaffCategoryBean> getStaffCodeIncre(StaffCategoryBean bb)
				{
					String staffcategory;
					StaffCategoryBean db1=null;
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					PreparedStatement s1=null;
				
					ResultSet rs1=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
												
						s = cn.prepareStatement("select stcatid,category from staffcategory where stcatid=?");
						s.setString(1, bb.getStcatid());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							db1=new StaffCategoryBean();
							bb.setStaffcategory(rs.getString("category"));
							String gstafcat=bb.getStaffcategory();
							//System.out.println(gstafcat);
							if(gstafcat.equals("TEACHING"))
							{
								staffcategory="TE";
							}
							else if(gstafcat.equals("NON TEACHING"))
							{
								staffcategory="NT";
							}
							else
							{
								staffcategory="ERROR";
							}
								
							//System.out.println(staffcategory+" choosed");
							//s1=cn.prepareStatement("select empcode from employee where empid=(select max(empid) FROM employee) and empcode like ?"); 
							//CAST(REPLACE(empcode, 'LAMO', '') AS UNSIGNED) DESC
						
							s1=cn.prepareStatement("select staffcode from staffdetails where staffcode like ? order by staffid desc limit 1");
							String staffcode=staffcategory;
							//System.out.println("value1=:"+empcode);
							s1.setString(1, staffcode+"%");
							rs1=s1.executeQuery();
							
							if (!rs1.isBeforeFirst() ) {    
							    //System.out.println("No data"); 
							    int intvalue=1;
							    String empvalueinc=staffcode+intvalue;
							    db1.setStaffcode(empvalueinc);
							}
							else
							{
							
							while(rs1.next())
							{
								
								db1.setStaffcode(rs1.getString("staffcode"));
								//System.out.println("emp code"+db1.getDepcode());
								String emp=db1.getStaffcode();
								String[] part=emp.split("(?<=\\D)(?=\\d)");
								
								String empchar=part[0];
								//System.out.println("part 0 "+empchar);
								int getvalue=Integer.parseInt(part[1]);
								//System.out.println("part 1 "+getvalue);
								int invalue=getvalue+1;
								//System.out.println(empchar+invalue);
								String finalempcode=empchar+invalue;
							
								db1.setStaffcode(finalempcode);
							
							
							
							//bb.setDepcode(depcode);
								
							}
							
						}
							al.add(db1);
						}
					}
					
					catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+" Error");
						try{
							cn.rollback();
						}
						catch(SQLException e1)
						{
							System.out.println(e1.getMessage());
						}
					}
					finally{
						try {
						DbCon dc=new DbCon();
						 dc.closeConnection(cn);
						 cn.close();
						 s.close();
						 rs.close();
						 rs1.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						 }
					return al;
				}
				
				
				public int getActivestaffcategoryNameCount(StaffCategoryBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select count(*) from staffcategory where status=?");
									ps2.setString(1, statusname);
									 rs2=ps2.executeQuery();
									while(rs2.next())
									{
										i=Integer.parseInt(rs2.getString(1));
									}
					} catch (SQLException e) {
									e.printStackTrace();
					}
					finally{
						try {
						DbCon dc=new DbCon();
						 dc.closeConnection(cd);
						 cd.close();
						 ps2.close();
						 rs2.close();
						  }
						catch (SQLException e)
						 {
						System.out.println(e);	 
						 }
						 }
					return i;
				}
}
