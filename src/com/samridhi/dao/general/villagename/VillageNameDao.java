package com.samridhi.dao.general.villagename;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;

import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.exception.DaoException;



public class VillageNameDao {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(VillageNameDao.class);
	
	//create=======================================
			
	public VillageNameBean create(VillageNameBean bb) 
	{
	Connection c = null;
    PreparedStatement ps = null;
    VillageNameBean createdBean = new VillageNameBean(); // Name it createdBean for clarity

    try {
        c = new DbCon().getconnection(); // Get connection
   
        String sql = "insert into village(villagename,areatype,description,status) values(?,?,?,?)";
        ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS); // This is key for retrieving auto-generated IDs
        ps.setString(1, bb.getVillagename());
        ps.setString(2, bb.getAreatype());
        ps.setString(3, bb.getDescription());
        ps.setString(4, bb.getStatus());
        int affectedRows = ps.executeUpdate();

        if (affectedRows == 0) {
            //throw new SQLException("Creating baseclass failed, no rows affected.");
            log.error("Creating town or village year failed, no rows affected ");
        }

        // Retrieve the auto-generated 'claid'
        try (ResultSet generatedKeys = ps.getGeneratedKeys()) {
            if (generatedKeys.next()) {
                createdBean.setVillid(String.valueOf(generatedKeys.getInt(1))); // Assuming claid is an int and the first generated key
            } else {
                //throw new SQLException("Creating baseclass failed, no ID obtained.");
            	log.error("Creating Village failed, no ID obtained.");
            }
        }

        createdBean.setVillagename(bb.getVillagename()); // Set the name from the input bean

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

		/*public VillageNameBean get(String areaname) {
			Connection c=null;
			VillageNameBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<VillageNameBean>l=new ArrayList<VillageNameBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct villagename,areatype,description from village where villagename=?");
			
				s.setString(1, areaname);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new VillageNameBean();
					bbean.setVillagename(rs.getString("villagename"));
					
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
	
	public VillageNameBean get(String villagename)  { // Renamed parameter for clarity
		VillageNameBean bbean = null; // Initialize to null, will be populated if found
   
        try (Connection c = new DbCon().getconnection(); // Get connection
             PreparedStatement ps = c.prepareStatement("select villagename from village where villagename=?")) {
           

            ps.setString(1, villagename); // Set the parameter

            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) { 
                    bbean = new VillageNameBean();
                    
                    bbean.setVillagename(rs.getString("villagename"));
                    }
                }

        } catch (SQLException e) {
            log.error("Database error during village name retrieval for '" + villagename + "': "+e);
        }
        return bbean; 
    }
		
		//Get all Department List
				/*public List<VillageNameBean> getVillageNameList(VillageNameBean bb)
				{
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select villid,villagename,areatype,description,status from village");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
							bb.setAreatype(rs.getString("areatype"));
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
				}	
				
				public List<VillageNameBean> getStatusBasedVillageNameList(VillageNameBean bb)
				{
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select villid,villagename,areatype,description,status from village where status=?");
						s.setString(1, bb.getStatus());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
							bb.setAreatype(rs.getString("areatype"));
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
				
				public List<VillageNameBean> getVillageNameDetail(VillageNameBean bb) {
					List<VillageNameBean> list=null;
					VillageNameBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<VillageNameBean>();
						bbean=new VillageNameBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select villid,villagename,areatype,description, status from village where villid=?");
						ps.setString(1, bb.getVillid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new VillageNameBean();
							bbean.setVillid(rs.getString("villid"));
							bbean.setVillagename(rs.getString("villagename"));
							bbean.setAreatype(rs.getString("areatype"));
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

				/*public VillageNameBean updateVillageName(VillageNameBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				VillageNameBean sbean=null;
				try {
					sbean=new VillageNameBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update village set villagename=?,description=?,status=? where villid=?");
					ps.setString(1, cb.getVillagename());
					ps.setString(2, cb.getDescription());
					ps.setString(3,	cb.getStatus());
					ps.setString(4, cb.getVillid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setVillid(cb.getVillid());
					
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
	
	public boolean updateVillageName(VillageNameBean cb) {
		
		Connection c = null;
		PreparedStatement ps = null;
		boolean updateSuccessfulm = false;
		String villid = cb.getVillid();
		String villagename=cb.getVillagename();
		VillageNameBean sbean = null;
		try {
			sbean = new VillageNameBean();
			c = new DbCon().getconnection();
			ps = c.prepareStatement("update village set villagename=?,areatype=?,description=?,status=? where villid=?");
			c.setAutoCommit(false);
			ps.setString(1, cb.getVillagename());
			ps.setString(2, cb.getAreatype());
			ps.setString(3, cb.getDescription());
			ps.setString(4, cb.getStatus());
			ps.setString(5, villid);
			int rowsAffected=ps.executeUpdate();
			if (rowsAffected > 0) {
				updateSuccessfulm=true;
				
				c.commit();
				sbean.setVillagename(cb.getVillagename());
				}
			else {
                c.rollback(); 
                updateSuccessfulm=false;
                 }
		} catch (SQLException e) {
            log.error("SQL Error during Village or town details update for id: " + villagename, e);
            try {
                if (c != null && !c.isClosed()) {
                    log.info("Attempting rollback for Village or town details: " + villagename);
                    c.rollback();
                }
            } catch (SQLException rollbackEx) {
                log.error("Error during rollback for Village or town details id: " + villagename, rollbackEx);
            }
            // Wrap the SQLException in a custom DAO exception and re-throw it
            throw new DaoException("Database error occurred while updating Village or town details for ID: " + villagename, e);

       
			}finally {
			            new DbCon().closeConnection(c);
			        
		}
		return updateSuccessfulm;
		}
				
		
				/*public VillageNameBean deleteVillageName(VillageNameBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					VillageNameBean sbean=null;
					String villid=sb.getVillid();
					try {
						sbean=new VillageNameBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from village where villid=?");
						ps.setString(1,villid);
						ps.executeUpdate();
						c.commit();
						sbean.setVillid(villid);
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

				
	public boolean deleteVillageName(VillageNameBean sb) {
        boolean deletionSuccessful = false; // Initialize status to false
        Connection connection = new DbCon().getconnection();
        String villid = sb.getVillid();
        int rowsAffected = 0;

        // Basic validation for the ID
        if (villid == null || villid.trim().isEmpty()) {
            log.warn("DAO: Attempt to delete village or town with null or empty ID. Returning false.");
            // No exception thrown, just log and return false
            return false;
        }

        // Use try-with-resources for automatic closing of Connection and PreparedStatement
        try (
             PreparedStatement ps = connection.prepareStatement("delete from village where villid=?")) {

            connection.setAutoCommit(false); // Start transaction

            ps.setString(1, villid);
            rowsAffected = ps.executeUpdate(); // Execute delete

            if (rowsAffected > 0) {
                connection.commit(); // Commit transaction if successful
                log.info("DAO: Successfully deleted village or town with ID: " + villid);
                deletionSuccessful = true; // Set flag to true on success
            } else {
                connection.rollback(); // Rollback if no rows were affected (ID not found)
                log.warn("DAO: No village or town found with ID: " + villid + " for deletion. Rolling back and returning false.");
                // deletionSuccessful remains false
            }

        } catch (SQLException e) {
            // Log the SQL exception details
            log.error("DAO: Database error during deletion of village or town with ID: " + villid + ". Error: " + e.getMessage(), e);
            try {
                // Attempt rollback on error
                if (e.getSQLState() != null && connection != null && !connection.getAutoCommit()) {
                     connection.rollback();
                }
            } catch (SQLException rollbackEx) {
                log.error("DAO: Error during rollback after failed deletion of village or town with ID: " + villid + ". Error: " + rollbackEx.getMessage(), rollbackEx);
            }
            // deletionSuccessful remains false
        } catch (Exception e) {
            // Catch any other unexpected exceptions
            log.error("DAO: An unexpected error occurred while deleting village or town with ID: " + villid + ". Error: " + e.getMessage(), e);
            // deletionSuccessful remains false
        }

        return deletionSuccessful; // Return the final status
    }
	
	
	public List<VillageNameBean> getAllVillageorTownlist(VillageNameBean bb) {
        List<VillageNameBean> baseClasses = new ArrayList<>();
        StringBuilder sqlBuilder = new StringBuilder("select villid,villagename,areatype,description,status from village");
        List<String> conditions = new ArrayList<>();
        List<Object> parameters = new ArrayList<>();

        if (bb != null) {
            if (bb.getVillid() != null && !bb.getVillid().isEmpty()) {
                conditions.add("villid = ?");
                parameters.add(bb.getVillid());
            }
            if (bb.getStatus() != null && !bb.getStatus().isEmpty()) {
                conditions.add("status = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStatus()); // Wildcards for LIKE
            }
            if (bb.getVillagename() != null && !bb.getVillagename().isEmpty()) {
                conditions.add("villagename = ?"); // Using LIKE for partial matches
                parameters.add(bb.getVillagename()); // Wildcards for LIKE
            }
            if (bb.getAreatype() != null && !bb.getAreatype().isEmpty()) {
                conditions.add("areatype = ?"); // Using LIKE for partial matches
                parameters.add(bb.getAreatype()); // Wildcards for LIKE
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
                    VillageNameBean currentBb = new VillageNameBean();
                    currentBb.setVillid(rs.getString("villid"));
                    currentBb.setVillagename(rs.getString("villagename"));
                    currentBb.setDescription(rs.getString("description"));
                    currentBb.setStatus(rs.getString("status"));
                    currentBb.setAreatype(rs.getString("areatype"));
                    baseClasses.add(currentBb);
                }
            }
        } catch (SQLException e) {
            log.error("Error retrieving village and town name with filter: " + e.getMessage());
        }
        return baseClasses;
    }
				
				//Get staff basic details List
				
				/*public List<VillageNameBean> getEmpCodeIncre(VillageNameBean bb)
				{
					VillageNameBean db1=null;
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					PreparedStatement s1=null;
				
					ResultSet rs1=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
												
						s = cn.prepareStatement("select villid,village,depcode from village where villid=?");
						s.setString(1, bb.getVillid());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							db1=new VillageNameBean();
							bb.setDepcode(rs.getString("depcode"));
							//s1=cn.prepareStatement("select empcode from employee where empid=(select max(empid) FROM employee) and empcode like ?"); 
							//CAST(REPLACE(empcode, 'LAMO', '') AS UNSIGNED) DESC
						
							s1=cn.prepareStatement("select empcode from employee where empcode like ? order by empid desc limit 1");
							String empcode=bb.getDepcode();
							//System.out.println("value1=:"+empcode);
							s1.setString(1, empcode+"%");
							rs1=s1.executeQuery();
							
							if (!rs1.isBeforeFirst() ) {    
							    //System.out.println("No data"); 
							    int intvalue=1;
							    String empvalueinc=empcode+intvalue;
							    db1.setDepcode(empvalueinc);
							}
							else
							{
							
							while(rs1.next())
							{
								
								db1.setDepcode(rs1.getString("empcode"));
								//System.out.println("emp code"+db1.getDepcode());
								String emp=db1.getDepcode();
								String[] part=emp.split("(?<=\\D)(?=\\d)");
								
								String empchar=part[0];
								//System.out.println("part 0"+empchar);
								int getvalue=Integer.parseInt(part[1]);
								//System.out.println("part 1"+getvalue);
								int invalue=getvalue+1;
								//System.out.println(empchar+invalue);
							String finalempcode=empchar+invalue;
							
							db1.setDepcode(finalempcode);
							
							
							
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
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						 }
					return al;
				}*/
				
				
				public int getActiveVillageNameCount(VillageNameBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select count(*) from village where status=?");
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
