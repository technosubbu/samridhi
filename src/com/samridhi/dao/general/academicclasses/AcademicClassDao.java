package com.samridhi.dao.general.academicclasses;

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



public class AcademicClassDao {
	private static final long serialVersionUID = 1L;
	private static final Logger log = Logger.getLogger(StaffBasicDetails.class);
	//create=======================================
		String ACTIVE_STATUS="active";
		
				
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
		                baseClass.setSetclaid(resultSet.getString("claid")); // Ensure your BaseClassBean has setSetclaid
		                baseClass.setBaseclassname(resultSet.getString("baseclassname"));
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

		 public BaseClassBean assignStaffintoClass(BaseClassBean bb)   { // Declare throws SQLException for better error propagation
		     String acadid="";   
			 Connection c = null;
		        PreparedStatement ps = null,ps1=null;
		        BaseClassBean createdBean = new BaseClassBean(); // Name it createdBean for clarity
		        ResultSet resultSet = null;
		        try {
		            c = new DbCon().getconnection(); // Get connection
		            String sql1="select acadid from academicyear where status=?";
		            
		            ps1=c.prepareStatement(sql1);
		            ps1.setString(1, ACTIVE_STATUS); // Parameter for classacademic.status
		            

		            resultSet = ps1.executeQuery();

		            while (resultSet.next()) {
		                BaseClassBean baseClass = new BaseClassBean();
		                baseClass.setAcadid(resultSet.getString("acadid")); // Ensure your BaseClassBean has setSetclaid
		                acadid=baseClass.getAcadid();
		            }
		            
		            String sql = "insert into classacademic(acadid,staffid,claid,status) values(?,?,?,?)";
		            
		            
		    
		            ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS); // This is key for retrieving auto-generated IDs

		            ps.setString(1, acadid);
		            ps.setString(2, bb.getStaffid());
		            ps.setString(3, bb.getClaid());
		            ps.setString(4, ACTIVE_STATUS);
		         
		            int affectedRows = ps.executeUpdate();

		            if (affectedRows == 0) {
		                //throw new SQLException("Creating baseclass failed, no rows affected.");
		                log.error("Assigning staff into class failed, no rows affected ");
		            }

		            // Retrieve the auto-generated 'claid'
		            try (ResultSet generatedKeys = ps.getGeneratedKeys()) {
		                if (generatedKeys.next()) {
		                    createdBean.setClaid(String.valueOf(generatedKeys.getInt(1))); // Assuming claid is an int and the first generated key
		                } else {
		                    //throw new SQLException("Creating baseclass failed, no ID obtained.");
		                	log.error("Assigning staff into class failed, no ID obtained.");
		                }
		            }

		            createdBean.setClaid(bb.getClaid()); // Set the name from the input bean

		        } catch (SQLException e) {
		        	
		            //System.err.println("Database error during baseclass creation: " + e.getMessage()); // Use System.err for errors
		        	log.error("SQL Exception is "+e);
		        	
		        } finally {
		            
		        	closeResources(resultSet, ps, c);
		        }
		        return createdBean;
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
		            ps.setString(3, ACTIVE_STATUS);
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

		    public List<BaseClassBean> getAllAllreadyAssignedClasslist(BaseClassBean bb) {
		        List<BaseClassBean> baseClasses = new ArrayList<>();
		        StringBuilder sqlBuilder = new StringBuilder("select ac.setclaid,ac.claid,ac.staffid,ac.acadid,ac.status,a.academicyear,"
		        		+ "c.baseclassname,s.staffname,s.staffphoto from classacademic as ac join academicyear as a on a.acadid=ac.acadid "
		        		+ "join baseclasses as c on c.claid=ac.claid join staffdetails as s on s.staffid=ac.staffid");
		        List<String> conditions = new ArrayList<>();
		        List<Object> parameters = new ArrayList<>();

		        if (bb != null) {
		            if (bb.getSetclaid() != null && !bb.getSetclaid().isEmpty()) {
		                conditions.add("ac.setclaid = ?");
		                parameters.add(bb.getSetclaid());
		            }
		            if (bb.getStatus() != null && !bb.getStatus().isEmpty()) {
		                conditions.add("ac.status = ?"); // Using LIKE for partial matches
		                parameters.add(bb.getStatus()); // Wildcards for LIKE
		            }
		            if (bb.getAcadid() != null && !bb.getAcadid().isEmpty()) {
		                conditions.add("ac.acadid = ?"); // Using LIKE for partial matches
		                parameters.add(bb.getAcadid()); // Wildcards for LIKE
		            }
		            if (bb.getStaffid() != null && !bb.getStaffid().isEmpty()) {
		                conditions.add("ac.staffid = ?"); // Using LIKE for partial matches
		                parameters.add(bb.getStaffid()); // Wildcards for LIKE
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
		                    currentBb.setClaid(rs.getString("ac.claid"));
		                    currentBb.setBaseclassname(rs.getString("c.baseclassname"));
		                    currentBb.setAcadid(rs.getString("ac.acadid"));
		                    currentBb.setStaffphoto(rs.getString("s.staffphoto"));
		                    currentBb.setAcademicyear(rs.getString("a.academicyear"));
		                    currentBb.setStaffname(rs.getString("s.staffname"));
		                    currentBb.setStatus(rs.getString("ac.status"));
		                    currentBb.setSetclaid(rs.getString("ac.setclaid"));
		                    baseClasses.add(currentBb);
		                }
		            }
		        } catch (SQLException e) {
		            log.error("Error retrieving base classes with filter: " + e.getMessage());
		        }
		        return baseClasses;
		    }
}