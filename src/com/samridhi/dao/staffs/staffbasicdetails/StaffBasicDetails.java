package com.samridhi.dao.staffs.staffbasicdetails;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import com.samridhi.exception.DaoException;

import org.apache.log4j.Logger;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.general.common.DateUtility;
import com.samridhi.general.common.NullableValueCheck;

public class StaffBasicDetails {

	private static final long serialVersionUID = 1L;
	private static final Logger log = Logger.getLogger(StaffBasicDetails.class);
	
	// create=======================================
	public StaffBean create(StaffBean bb) {
System.out.println("gender is "+bb.getGender());
		Connection c = null;
		PreparedStatement ps = null;
		StaffBean bbean = new StaffBean();
		 try {
		        c = new DbCon().getconnection(); // Get connection
		   
		        String sql = "insert into staffdetails( stcatid, villid, staffcode, staffname,dateofbirth,fathername  , "
					+ "mothername ,maritalstatus, spousename, bloodgroup,staffcontactno,stafsecondaryno , corresaddress ,permanentaddress,"
					+"dateofjoin, aadhaarno,pan,status,staffphoto,gender) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";

		    ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS); // This is key for retrieving auto-generated IDs
			ps.setString(1, bb.getStaffcatid());
			ps.setString(2, bb.getVillid());
			ps.setString(3, bb.getStaffcode());
			ps.setString(4, bb.getStaffname());
			ps.setString(5, bb.getDateofbirth());
			ps.setString(6, bb.getFathername());
			ps.setString(7, bb.getMothername());
			ps.setString(8, bb.getMaritalstatus());
			ps.setString(9, bb.getSpousename());
			ps.setString(10, bb.getBloodgroup());
			ps.setString(11, bb.getStaffcontactno());
			ps.setString(12, bb.getStafsecondaryno());
			ps.setString(13, bb.getCorresaddress());
			ps.setString(14, bb.getPermanentaddress());
			ps.setString(15, bb.getDateofjoin());
			ps.setString(16, bb.getAadhaarno());
			ps.setString(17, bb.getPan());
			ps.setString(18, bb.getStatus());
			ps.setString(19,bb.getStaffphoto());
			ps.setString(20, bb.getGender());
			 int affectedRows = ps.executeUpdate();

		        if (affectedRows == 0) {
		            //throw new SQLException("Creating baseclass failed, no rows affected.");
		            log.error("Creating staff profile failed, no rows affected ");
		        }

		        // Retrieve the auto-generated 'claid'
		        try (ResultSet generatedKeys = ps.getGeneratedKeys()) {
		            if (generatedKeys.next()) {
		            	bbean.setStaffid(String.valueOf(generatedKeys.getInt(1))); // Assuming claid is an int and the first generated key
		            } else {
		                //throw new SQLException("Creating baseclass failed, no ID obtained.");
		            	log.error("Creating staff profile failed, no ID obtained.");
		            }
		        }

		        bbean.setStaffname(bb.getStaffname()); // Set the name from the input bean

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
		    return bbean;
		}

	/*public List<StaffBean> getAllStaffsList(StaffBean sb) {

		Connection cn = null;
		List<StaffBean> al = new ArrayList<StaffBean>();
		ResultSet rs = null;
		PreparedStatement s = null;
		try {
			cn = new DbCon().getconnection();
			cn.setAutoCommit(false);
			s = cn.prepareStatement(
					"select s.staffid,s.stcatid,s.villid,v.villagename,s.staffphoto,s.staffcode,c.category,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno,s.accholdername,s.bankname,s.ifsccode,s.accountno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid where s.status=? order by s.staffid");
			s.setString(1, sb.getStatus());
			rs = s.executeQuery();
			cn.commit();
			while (rs.next()) {
				sb = new StaffBean();
				sb.setStaffphoto(rs.getString("s.staffphoto"));
				sb.setStaffid(rs.getString("s.staffid"));
				sb.setStaffcatid(rs.getString("s.stcatid"));
				sb.setVillid(rs.getString("s.villid"));
				sb.setVillagename(rs.getString("v.villagename"));
				sb.setStaffcode(rs.getString("s.staffcode"));
				sb.setStaffcategoryname(rs.getString("c.category"));
				sb.setStaffname(rs.getString("s.staffname"));
				sb.setDateofbirth(rs.getString("s.dateofbirth"));
				sb.setFathername(rs.getString("s.fathername"));
				sb.setMothername(rs.getString("s.mothername"));
				sb.setMaritalstatus(rs.getString("s.maritalstatus"));
				sb.setSpousename(rs.getString("s.spousename"));
				sb.setBloodgroup(rs.getString("s.bloodgroup"));
				sb.setStaffcontactno(rs.getString("s.staffcontactno"));
				sb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
				sb.setCorresaddress(rs.getString("s.corresaddress"));
				sb.setPermanentaddress(rs.getString("s.permanentaddress"));
					
				
				//sb.setDateofjoin(rs.getString("s.dateofjoin"));
				Date sqlDate = rs.getDate("s.dateofjoin");
				LocalDate localDate = sqlDate.toLocalDate();
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");
				String formattedDate = localDate.format(formatter);
				sb.setDateofjoin(rs.getString("s.dateofjoin"));
				
				
				Date dateofquit=rs.getDate("s.dateofquit");
				LocalDate localDate1 = dateofquit.toLocalDate();
				String formattedquitDate = localDate1.format(formatter);
				sb.setDateofquit(rs.getString("s.dateofquit"));
				
				sb.setAadhaarno(rs.getString("s.aadhaarno"));
				sb.setPan(rs.getString("s.pan"));
				
				
				sb.setAccountno(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accountno"));
				sb.setAccholdername(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accholdername"));
				sb.setIfsccode(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.ifsccode"));
				sb.setBankname(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.bankname"));
				
				
									
				al.add(sb);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			System.out.println(e);
			try {
				cn.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(cn);
				cn.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println(e);
			}
		}
		return al;

	}*/
	
	public List<StaffBean> getAllStaffPersonalDetailslist(StaffBean bb) {
        List<StaffBean> baseClasses = new ArrayList<>();
        StringBuilder sqlBuilder = new StringBuilder("select s.staffid,s.stcatid,s.villid,v.villagename,s.staffphoto,s.staffcode,c.category,s.gender,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno,s.accholdername,s.bankname,s.ifsccode,s.accountno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid");
        List<String> conditions = new ArrayList<>();
        List<Object> parameters = new ArrayList<>();

        if (bb != null) {
            if (bb.getStaffid() != null && !bb.getStaffid().isEmpty()) {
                conditions.add("s.staffid = ?");
                parameters.add(bb.getStaffid());
            }
            if (bb.getStatus() != null && !bb.getStatus().isEmpty()) {
                conditions.add("s.status = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStatus()); // Wildcards for LIKE
            }
            if (bb.getStaffcatid() != null && !bb.getStaffcatid().isEmpty()) {
                conditions.add("s.stcatid = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStaffcatid()); // Wildcards for LIKE
            }
            if (bb.getVillid() != null && !bb.getVillid().isEmpty()) {
                conditions.add("s.villid = ?"); // Using LIKE for partial matches
                parameters.add(bb.getVillid()); // Wildcards for LIKE
            }
            if (bb.getStaffcategoryname() != null && !bb.getStaffcategoryname().isEmpty()) {
                conditions.add("c.category = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStaffcategoryname()); // Wildcards for LIKE
            }
            if (bb.getStaffcode() != null && !bb.getStaffcode().isEmpty()) {
                conditions.add("s.staffcode = ?"); // Using LIKE for partial matches
                parameters.add(bb.getStaffcode()); // Wildcards for LIKE
            }
        	}

        if (!conditions.isEmpty()) {
            sqlBuilder.append(" where ").append(String.join(" and ", conditions));
        }
        
     // Append the ORDER BY clause here
        sqlBuilder.append(" order by s.staffid asc"); // Example: Order by staff name ascending

        try (Connection cn = new DbCon().getconnection();
             PreparedStatement s = cn.prepareStatement(sqlBuilder.toString())) {

            // Set parameters based on the collected list
            for (int i = 0; i < parameters.size(); i++) {
                s.setObject(i + 1, parameters.get(i));
            }
            try (ResultSet rs = s.executeQuery()) {
                while (rs.next()) {
                	StaffBean currentBb = new StaffBean();
                	currentBb.setStaffphoto(rs.getString("s.staffphoto"));
    				currentBb.setStaffid(rs.getString("s.staffid"));
    				currentBb.setStaffcatid(rs.getString("s.stcatid"));
    				currentBb.setVillid(rs.getString("s.villid"));
    				currentBb.setVillagename(rs.getString("v.villagename"));
    				currentBb.setStaffcode(rs.getString("s.staffcode"));
    				currentBb.setStaffcategoryname(rs.getString("c.category"));
    				currentBb.setStaffname(rs.getString("s.staffname"));
    				
    				String dateOfBirthString = rs.getString("s.dateofbirth");
    				String formattedDate = DateUtility.formatDateString(
    	                    dateOfBirthString,
    	                    "yyyy-MM-dd", // Input format from MySQL (as String)
    	                    "dd/MM/yyyy"  // Desired output format
    	            );
    				currentBb.setDateofbirth(formattedDate);
    				    				
    				//currentBb.setDateofbirth(rs.getString("s.dateofbirth"));
    				currentBb.setFathername(rs.getString("s.fathername"));
    				currentBb.setMothername(rs.getString("s.mothername"));
    				currentBb.setMaritalstatus(rs.getString("s.maritalstatus"));
    				currentBb.setSpousename(rs.getString("s.spousename"));
    				currentBb.setBloodgroup(rs.getString("s.bloodgroup"));
    				currentBb.setStaffcontactno(rs.getString("s.staffcontactno"));
    				currentBb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
    				currentBb.setCorresaddress(rs.getString("s.corresaddress"));
    				currentBb.setPermanentaddress(rs.getString("s.permanentaddress"));
    				currentBb.setGender(rs.getString("s.gender"));
    				String dateOfJoinString = rs.getString("s.dateofjoin");
    				String CorrectGeneratedString = DateUtility.formatDateString(
    						dateOfJoinString,
    	                    "yyyy-MM-dd", // Input format from MySQL (as String)
    	                    "dd/MM/yyyy"  // Desired output format
    	            );
    				 				
    				currentBb.setDateofjoin(CorrectGeneratedString);
    				   				  
    				String dateOfQuitString = rs.getString("s.dateofquit");
    				String CorrectGeneratedString1 = DateUtility.formatDateString(
    						dateOfQuitString,
    	                    "yyyy-MM-dd", // Input format from MySQL (as String)
    	                    "dd/MM/yyyy"  // Desired output format
    	            );
    				 				
    				currentBb.setDateofquit(CorrectGeneratedString1);
    				
    				//currentBb.setDateofquit(rs.getString("s.dateofquit"));
    				
    				currentBb.setAadhaarno(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.aadhaarno"));
    				currentBb.setPan(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.pan"));
    				
    				
    				currentBb.setAccountno(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accountno"));
    				currentBb.setAccholdername(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accholdername"));
    				currentBb.setIfsccode(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.ifsccode"));
    				currentBb.setBankname(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.bankname"));
    				    
                    
                    
                    baseClasses.add(currentBb);
                }
            }
        } catch (SQLException e) {
            log.error("Error retrieving staff category with filter: " + e.getMessage());
        }
        return baseClasses;
    }

	/*public List<StaffBean> getTeachingStaffsDetails(StaffBean sb) {

		Connection cn = null;
		List<StaffBean> al = new ArrayList<StaffBean>();
		ResultSet rs = null;
		PreparedStatement s = null;
		try {
			cn = new DbCon().getconnection();
			cn.setAutoCommit(false);
			s = cn.prepareStatement(
					"select s.staffid,s.stcatid,s.villid,v.villagename,s.gender,s.staffcode,s.staffphoto,c.category,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid where s.status=? and c.category='TEACHING' order by s.staffid");
			s.setString(1, sb.getStatus());
			rs = s.executeQuery();
			cn.commit();
			while (rs.next()) {
				sb = new StaffBean();
				
				sb.setStaffid(rs.getString("s.staffid"));
				sb.setStaffcatid(rs.getString("s.stcatid"));
				sb.setVillid(rs.getString("s.villid"));
				sb.setVillagename(rs.getString("v.villagename"));
				sb.setStaffcode(rs.getString("s.staffcode"));
				sb.setStaffphoto(rs.getString("s.staffphoto"));
				sb.setGender(rs.getString("s.gender"));
				sb.setStaffcategoryname(rs.getString("c.category"));
				sb.setStaffname(rs.getString("s.staffname"));
				sb.setDateofbirth(rs.getString("s.dateofbirth"));
				sb.setFathername(rs.getString("s.fathername"));
				sb.setMothername(rs.getString("s.mothername"));
				sb.setMaritalstatus(rs.getString("s.maritalstatus"));
				sb.setSpousename(rs.getString("s.spousename"));
				sb.setBloodgroup(rs.getString("s.bloodgroup"));
				sb.setStaffcontactno(rs.getString("s.staffcontactno"));
				sb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
				sb.setCorresaddress(rs.getString("s.corresaddress"));
				sb.setPermanentaddress(rs.getString("s.permanentaddress"));
				sb.setDateofjoin(rs.getString("s.dateofjoin"));
				sb.setDateofquit(rs.getString("s.dateofquit"));
				sb.setAadhaarno(rs.getString("s.aadhaarno"));
				sb.setPan(rs.getString("s.pan"));
									
				al.add(sb);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			System.out.println(e);
			try {
				cn.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(cn);
				cn.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println(e);
			}
		}
		return al;

	}
	
	public List<StaffBean> getNonTeachingStaffsDetails(StaffBean sb) {

		Connection cn = null;
		List<StaffBean> al = new ArrayList<StaffBean>();
		ResultSet rs = null;
		PreparedStatement s = null;
		try {
			cn = new DbCon().getconnection();
			cn.setAutoCommit(false);
			s = cn.prepareStatement(
					"select s.staffid,s.stcatid,s.villid,v.villagename,s.gender,s.staffphoto,s.staffcode,c.category,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid where s.status=? and c.category='NON TEACHING' order by s.staffid");
			s.setString(1, sb.getStatus());
			rs = s.executeQuery();
			cn.commit();
			while (rs.next()) {
				sb = new StaffBean();
			
				sb.setStaffid(rs.getString("s.staffid"));
				sb.setStaffcatid(rs.getString("s.stcatid"));
				sb.setVillid(rs.getString("s.villid"));
				sb.setGender(rs.getString("s.gender"));
				sb.setVillagename(rs.getString("v.villagename"));
				sb.setStaffcode(rs.getString("s.staffcode"));
				sb.setStaffphoto(rs.getString("s.staffphoto"));
				sb.setStaffcategoryname(rs.getString("c.category"));
				sb.setStaffname(rs.getString("s.staffname"));
				sb.setDateofbirth(rs.getString("s.dateofbirth"));
				sb.setFathername(rs.getString("s.fathername"));
				sb.setMothername(rs.getString("s.mothername"));
				sb.setMaritalstatus(rs.getString("s.maritalstatus"));
				sb.setSpousename(rs.getString("s.spousename"));
				sb.setBloodgroup(rs.getString("s.bloodgroup"));
				sb.setStaffcontactno(rs.getString("s.staffcontactno"));
				sb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
				sb.setCorresaddress(rs.getString("s.corresaddress"));
				sb.setPermanentaddress(rs.getString("s.permanentaddress"));
				sb.setDateofjoin(rs.getString("s.dateofjoin"));
				sb.setDateofquit(rs.getString("s.dateofquit"));
				sb.setAadhaarno(rs.getString("s.aadhaarno"));
				sb.setPan(rs.getString("s.pan"));
									
				al.add(sb);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			System.out.println(e);
			try {
				cn.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(cn);
				cn.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println(e);
			}
		}
		return al;

	}
	
	public List<StaffBean> getStaffDetailsCategoryBase(StaffBean sb) {

		Connection cn = null;
		List<StaffBean> al = new ArrayList<StaffBean>();
		ResultSet rs = null;
		PreparedStatement s = null;
		try {
			cn = new DbCon().getconnection();
			cn.setAutoCommit(false);
			s = cn.prepareStatement(
					"select s.staffid,s.stcatid,s.villid,v.villagename,s.staffcode,c.category,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid where s.status=? and s.stcatid=?");
			s.setString(1, sb.getStatus());
			s.setString(2, sb.getStaffcatid());
			rs = s.executeQuery();
			cn.commit();
			while (rs.next()) {
				sb = new StaffBean();
				sb.setStaffid(rs.getString("s.staffid"));
				sb.setStaffcatid(rs.getString("s.stcatid"));
				sb.setVillid(rs.getString("s.villid"));
				sb.setVillagename(rs.getString("v.villagename"));
				sb.setStaffcode(rs.getString("s.staffcode"));
				sb.setStaffcategoryname(rs.getString("c.category"));
				sb.setStaffname(rs.getString("s.staffname"));
				
				String dateOfBirthString = rs.getString("s.dateofbirth");
				String formattedDate = DateUtility.formatDateString(
	                    dateOfBirthString,
	                    "yyyy-MM-dd", // Input format from MySQL (as String)
	                    "dd-MM-yyyy"  // Desired output format
	            );
	            sb.setDateofbirth(formattedDate);
				
				sb.setFathername(rs.getString("s.fathername"));
				sb.setMothername(rs.getString("s.mothername"));
				sb.setMaritalstatus(rs.getString("s.maritalstatus"));
				sb.setSpousename(rs.getString("s.spousename"));
				sb.setBloodgroup(rs.getString("s.bloodgroup"));
				sb.setStaffcontactno(rs.getString("s.staffcontactno"));
				sb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
				sb.setCorresaddress(rs.getString("s.corresaddress"));
				sb.setPermanentaddress(rs.getString("s.permanentaddress"));
				
				
				
				sb.setDateofjoin(rs.getString("s.dateofjoin"));
				sb.setDateofquit(rs.getString("s.dateofquit"));
				sb.setAadhaarno(rs.getString("s.aadhaarno"));
				sb.setPan(rs.getString("s.pan"));
				al.add(sb);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			System.out.println(e);
			try {
				cn.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(cn);
				cn.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println(e);
			}
		}
		return al;

	}
	
	public StaffBean get(String staffcode) {
		Connection c = null;
		StaffBean bbean = null;
		PreparedStatement s = null;
		ResultSet rs = null;
		List<StaffBean> l = new ArrayList<StaffBean>();
		try {

			c = new DbCon().getconnection();
			c.setAutoCommit(false);
			s = c.prepareStatement("select distinct staffcode from staffdetails where staffcode=?");
			s.setString(1, staffcode);

			rs = s.executeQuery();
			c.commit();
			while (rs.next()) {
				bbean = new StaffBean();
				bbean.setStaffcode(rs.getString("staffcode"));

				l.add(bbean);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			try {
				c.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(c);
				c.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println("Error" + e);

			}
		}
		return bbean;

	}

	public List<StaffBean> getStaffsDetailsBasedonStaffid(StaffBean sb) {

		Connection cn = null;
		List<StaffBean> al = new ArrayList<StaffBean>();
		ResultSet rs = null;
		PreparedStatement s = null;
		try {
			cn = new DbCon().getconnection();
			cn.setAutoCommit(false);
			s = cn.prepareStatement(
					"select s.staffid,s.stcatid,s.villid,v.villagename,s.gender,s.staffcode,s.staffphoto,c.category,s.staffname,s.dateofbirth,s.fathername,s.mothername,s.maritalstatus,"
					+ "s.spousename,s.bloodgroup,s.staffcontactno,s.stafsecondaryno,s.accholdername,s.bankname,s.ifsccode,s.accountno, s.corresaddress,s.permanentaddress,s.dateofjoin,s.dateofquit,"
					+ "s.aadhaarno,s.pan,s.status from staffdetails as s inner join staffcategory as c on s.stcatid=c.stcatid"
					+ " inner join village as v on v.villid=s.villid where s.staffid=?");
			s.setString(1, sb.getStaffid());
			rs = s.executeQuery();
			cn.commit();
			while (rs.next()) {
				sb = new StaffBean();
			
				sb.setStaffid(rs.getString("s.staffid"));
				sb.setStaffcatid(rs.getString("s.stcatid"));
				sb.setVillid(rs.getString("s.villid"));
				sb.setVillagename(rs.getString("v.villagename"));
				sb.setStaffcode(rs.getString("s.staffcode"));
				sb.setStaffphoto(rs.getString("s.staffphoto"));
				sb.setStaffcategoryname(rs.getString("c.category"));
				sb.setStaffname(rs.getString("s.staffname"));
				sb.setGender(rs.getString("s.gender"));
				String dateOfBirthString = rs.getString("s.dateofbirth");
				String formattedDate = DateUtility.formatDateString(
	                    dateOfBirthString,
	                    "yyyy-MM-dd", // Input format from MySQL (as String)
	                    "dd-MM-yyyy"  // Desired output format
	            );
	            sb.setDateofbirth(formattedDate);
	            
		       			
				
				sb.setFathername(rs.getString("s.fathername"));
				sb.setMothername(rs.getString("s.mothername"));
				sb.setMaritalstatus(rs.getString("s.maritalstatus"));
				sb.setSpousename(rs.getString("s.spousename"));
				sb.setBloodgroup(rs.getString("s.bloodgroup"));
				sb.setStaffcontactno(rs.getString("s.staffcontactno"));
				sb.setStafsecondaryno(rs.getString("s.stafsecondaryno"));
				sb.setCorresaddress(rs.getString("s.corresaddress"));
				sb.setPermanentaddress(rs.getString("s.permanentaddress"));
				//sb.setDateofjoin(rs.getString("s.dateofjoin"));
				String dateofjoin = rs.getString("s.dateofjoin");
				String formattedDate1 = DateUtility.formatDateString(
						dateofjoin,
	                    "yyyy-MM-dd", // Input format from MySQL (as String)
	                    "dd-MM-yyyy"  // Desired output format
	            );
	            sb.setDateofjoin(formattedDate1);
	            
				//sb.setDateofquit(rs.getString("s.dateofquit"));
				sb.setAadhaarno(rs.getString("s.aadhaarno"));
				sb.setPan(rs.getString("s.pan"));
				sb.setAccountno(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accountno"));
				sb.setAccholdername(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.accholdername"));
				sb.setIfsccode(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.ifsccode"));
				sb.setBankname(NullableValueCheck.getOptionalStringOrDefaultNotGiven(rs,"s.bankname"));					
				al.add(sb);
			}
		} catch (SQLException e) {

			e.printStackTrace();
			System.out.println(e);
			try {
				cn.rollback();
			} catch (SQLException e1) {
				System.out.println(e1.getMessage());
			}
		} finally {
			try {
				DbCon dc = new DbCon();
				dc.closeConnection(cn);
				cn.close();
				s.close();
				rs.close();
			} catch (SQLException e) {
				System.out.println(e);
			}
		}
		return al;
	}*/
	
	public boolean updateStaffDetails(StaffBean cb) {
		
		Connection c = null;
		PreparedStatement ps = null;
		boolean updateSuccessfulm = false;
		String employeeid = cb.getStaffid();
		StaffBean sbean = null;
		try {
			sbean = new StaffBean();
			c = new DbCon().getconnection();
			
			ps = c.prepareStatement(
					"update staffdetails set staffname=?,gender=?,fathername=?,mothername=?,maritalstatus=?,spousename=?,"
							+ "bloodgroup=?,staffcontactno=?,stafsecondaryno=?,corresaddress=?,permanentaddress=?,"
							+ "aadhaarno=?,pan=?,dateofbirth=?,villid=?,dateofjoin=? where staffid=?");
			c.setAutoCommit(false);
			ps.setString(1, cb.getStaffname());
			ps.setString(2, cb.getGender());
			ps.setString(3, cb.getFathername());
			ps.setString(4, cb.getMothername());
			ps.setString(5, cb.getMaritalstatus());
			ps.setString(6, cb.getSpousename());
			ps.setString(7, cb.getBloodgroup());
			ps.setString(8, cb.getStaffcontactno());
			ps.setString(9, cb.getStafsecondaryno());
			ps.setString(10, cb.getCorresaddress());
			ps.setString(11, cb.getPermanentaddress());
			ps.setString(12, cb.getAadhaarno());
			ps.setString(13, cb.getPan());
			ps.setString(14, cb.getDateofbirth());
			ps.setString(15, cb.getVillid());
			ps.setString(16, cb.getDateofjoin());
			
			ps.setString(17, employeeid);

			int rowsAffected=ps.executeUpdate();
			if (rowsAffected > 0) {
				updateSuccessfulm=true;
				
				c.commit();
				sbean.setStaffname(cb.getStaffname());
				//sbean.setTextmessage(updateSuccessfulm);
			}
			else {
                c.rollback(); // Rollback if no rows were affected (e.g., staffid not found)
               updateSuccessfulm=false;
               //sbean.setTextmessage(updateSuccessfulm);
            }
		} catch (SQLException e) {
            log.error("SQL Error during staff details update for staffid: " + employeeid, e);
            try {
                if (c != null && !c.isClosed()) {
                    log.info("Attempting rollback for staffid: " + employeeid);
                    c.rollback();
                }
            } catch (SQLException rollbackEx) {
                log.error("Error during rollback for staffid: " + employeeid, rollbackEx);
            }
            // Wrap the SQLException in a custom DAO exception and re-throw it
            throw new DaoException("Database error occurred while updating staff details for ID: " + employeeid, e);

       
    }finally {

			
			            new DbCon().closeConnection(c);
			        
		}
		return updateSuccessfulm;
	}
	public StaffBean deleteEmployee(StaffBean sb) {

		Connection c = null;
		PreparedStatement ps = null;
		StaffBean sbean = null;
		String empid = sb.getStaffid();
		try {
			sbean = new StaffBean();
			c = new DbCon().getconnection();
			c.setAutoCommit(false);
			ps = c.prepareStatement("delete from staffdetails where staffid=?");
			
			ps.setString(1, empid);
			ps.executeUpdate();
			c.commit();
			sbean.setStaffid(empid);
		} catch (SQLException e) {

			e.printStackTrace();
			try {
				c.rollback();
			} catch (SQLException e1) {
				System.err.println(e1.getMessage());
			}
		}

		finally {

			DbCon dc = new DbCon();
			dc.closeConnection(c);
			try {
				ps.close();
				c.close();
			} catch (SQLException e) {
				System.err.println("Error" + e);
			}

		}
		return sbean;
	}
	
public boolean updateStaffBankDetails(StaffBean cb) {
		
		Connection c = null;
		PreparedStatement ps = null;
		boolean updateSuccessfulm = false;
		String employeeid = cb.getStaffid();
		StaffBean sbean = null;
		try {
			sbean = new StaffBean();
			c = new DbCon().getconnection();
			
			ps = c.prepareStatement(
					"update staffdetails set accholdername=?,bankname=?,ifsccode=?,accountno=? where staffid=?");
			c.setAutoCommit(false);
			ps.setString(1, cb.getAccholdername());
			ps.setString(2, cb.getBankname());
			ps.setString(3, cb.getIfsccode());
			ps.setString(4, cb.getAccountno());
			ps.setString(5, employeeid);

			int rowsAffected=ps.executeUpdate();
			if (rowsAffected > 0) {
				updateSuccessfulm=true;
				
				c.commit();
				sbean.setStaffid(cb.getStaffid());
				//sbean.setTextmessage(updateSuccessfulm);
			}
			else {
                c.rollback(); // Rollback if no rows were affected (e.g., staffid not found)
               updateSuccessfulm=false;
               //sbean.setTextmessage(updateSuccessfulm);
            }
		} catch (SQLException e) {
            log.error("SQL Error during staff details update for staffid: " + employeeid, e);
            try {
                if (c != null && !c.isClosed()) {
                    log.info("Attempting rollback for staffid: " + employeeid);
                    c.rollback();
                }
            } catch (SQLException rollbackEx) {
                log.error("Error during rollback for staffid: " + employeeid, rollbackEx);
            }
            // Wrap the SQLException in a custom DAO exception and re-throw it
            throw new DaoException("Database error occurred while updating staff details for ID: " + employeeid, e);

       
    }finally {
        // Close resources in a null-safe manner
        try {
            if (ps != null) {
                ps.close();
            }
        } catch (SQLException e) {
            System.err.println("Error closing PreparedStatement: " + e.getMessage());
        }
        if (c != null) {
		    // It's better to delegate connection closing back to DbCon if it manages a pool
		    // Otherwise, just c.close() is fine if DbCon doesn't manage a pool.
		    // If DbCon has a closeConnection method, use it:
		    new DbCon().closeConnection(c);
		    
		}
    }
		return updateSuccessfulm;
	}
	
public boolean deleteStaffName(StaffBean sb) {
    boolean deletionSuccessful = false; // Initialize status to false
    Connection connection = new DbCon().getconnection();
    String staffid = sb.getStaffid();
    int rowsAffected = 0;

    // Basic validation for the ID
    if (staffid == null || staffid.trim().isEmpty()) {
        log.warn("DAO: Attempt to delete staff name with null or empty ID. Returning false.");
        // No exception thrown, just log and return false
        return false;
    }

    // Use try-with-resources for automatic closing of Connection and PreparedStatement
    try (
         PreparedStatement ps = connection.prepareStatement("delete from staffdetails where staffid = ?")) {

        connection.setAutoCommit(false); // Start transaction

        ps.setString(1, staffid);
        rowsAffected = ps.executeUpdate(); // Execute delete

        if (rowsAffected > 0) {
            connection.commit(); // Commit transaction if successful
            log.info("DAO: Successfully deleted staff name with ID: " + staffid);
            deletionSuccessful = true; // Set flag to true on success
        } else {
            connection.rollback(); // Rollback if no rows were affected (ID not found)
            log.warn("DAO: No staff name found with ID: " + staffid + " for deletion. Rolling back and returning false.");
            // deletionSuccessful remains false
        }

    } catch (SQLException e) {
        // Log the SQL exception details
        log.error("DAO: Database error during deletion of staff name with ID: " + staffid + ". Error: " + e.getMessage(), e);
        try {
            // Attempt rollback on error
            if (e.getSQLState() != null && connection != null && !connection.getAutoCommit()) {
                 connection.rollback();
            }
        } catch (SQLException rollbackEx) {
            log.error("DAO: Error during rollback after failed deletion of staff name with ID: " + staffid + ". Error: " + rollbackEx.getMessage(), rollbackEx);
        }
        // deletionSuccessful remains false
    } catch (Exception e) {
        // Catch any other unexpected exceptions
        log.error("DAO: An unexpected error occurred while deleting class name with ID: " + staffid + ". Error: " + e.getMessage(), e);
        // deletionSuccessful remains false
    }

    return deletionSuccessful; // Return the final status
}

}