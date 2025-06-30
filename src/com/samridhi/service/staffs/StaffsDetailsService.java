package com.samridhi.service.staffs;


import java.sql.SQLException;
import java.util.List;






import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.dao.staffs.staffbasicdetails.StaffBasicDetails;

import org.apache.log4j.Logger;

import com.samridhi.exception.DaoException;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;

public class StaffsDetailsService {
	private static final long serialVersionUID = 1L;
	 private final static Logger log = Logger.getLogger(StaffsDetailsService.class);
	StaffBasicDetails bd;
	boolean updateResult;
public StaffsDetailsService(){
	this.bd=new StaffBasicDetails();
	
}
public StaffBean createNewStaffs(StaffBean bb)
{
	StaffBean bbean=null;
	if((!isStaffsCodeAvailable(bb.getStaffcode()))&&(bb.getStaffcode()!=null)&&(bb.getStaffcode()!=""))
	{
		bbean=bd.create(bb);
	}
	

	return bbean;
}
/*private boolean isStaffsCode(String staffcode) {
	StaffBean eb=null;
	try {
		eb=bd.get(staffcode);
	}catch(Exception e)
	{
		e.getMessage();
	}
	if(eb!=null)
	{
		return true;
	}
	else
	{
	return false;
}
}*/

public boolean isStaffsCodeAvailable(String staffcode) {
	StaffBean filterBean = new StaffBean(); // Correct: Instantiate the object
    filterBean.setStaffcode(staffcode); // Now you can set its property

    List<StaffBean> matchingCategories = null; // 'getAllStaffCategorylist' returns a List
    try {
        // 'bd' is presumably an instance of a class that contains getAllStaffCategorylist
        // and should be initialized, e.g., via constructor injection or a factory.
        matchingCategories = bd.getAllStaffPersonalDetailslist(filterBean);
    } catch (Exception e) {
        e.printStackTrace(); // Log the exception properly instead of just printing stack trace
        // Consider re-throwing a custom exception or returning false on error
        return false; // If an error occurs, it means we couldn't verify availability
    }

    // If the list is not null and not empty, it means a matching category was found.
    return matchingCategories != null && !matchingCategories.isEmpty();
}


public List<StaffBean> getStaffsDetails(String status)
{
	StaffBean sb=new StaffBean();
	/*System.out.println("service status "+status);*/
	sb.setStatus(status);
	StaffBasicDetails sd= new StaffBasicDetails();
	return sd.getAllStaffPersonalDetailslist(sb);
}

public List<StaffBean> getTeachingStaffsDetails(String status)
{
	StaffBean sb=new StaffBean();
	sb.setStaffcategoryname("TEACHING");
	sb.setStatus(status);
	StaffBasicDetails sd= new StaffBasicDetails();
	return sd.getAllStaffPersonalDetailslist(sb);
}

public List<StaffBean> getNonTeachingStaffsDetails(String status)
{
	StaffBean sb=new StaffBean();
	sb.setStaffcategoryname("NON TEACHING");
	sb.setStatus(status);
	StaffBasicDetails sd= new StaffBasicDetails();
	return sd.getAllStaffPersonalDetailslist(sb);
}

public List<StaffBean> getStaffDetailsCategoryBase(String status,String stcatid)
{
	StaffBean sb=new StaffBean();
	/*System.out.println("service status "+status);*/
	sb.setStatus(status);
	sb.setStaffcatid(stcatid);
	StaffBasicDetails sd= new StaffBasicDetails();
	return sd.getAllStaffPersonalDetailslist(sb);
}


public List<StaffBean> getStaffsDetailsBasedonStaffid(String staffid)
{
	StaffBean sb=new StaffBean();
	/*System.out.println("service status "+status);*/
	sb.setStaffid(staffid);
	StaffBasicDetails sd= new StaffBasicDetails();
	return sd.getAllStaffPersonalDetailslist(sb);
}

public boolean updateStaffBasicDetails(StaffBean bb)throws ServiceException {
    boolean updateResult = false;

    try {
        updateResult = bd.updateStaffDetails(bb);

        if (updateResult) {
            log.info("Service layer: Staff details for staffid '" + bb.getStaffid() + "' updated successfully.");
        } else {
            log.warn("Service layer: Staff with ID '" + bb.getStaffid() + "' not found for update.");
            log.error("Staff with ID " + bb.getStaffid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for staffid: " + bb.getStaffid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for staffid: " + bb.getStaffid(), sqlEx);
                log.error("A staff member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during staff update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during staff update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating staff for staffid: " + bb.getStaffid(), ex);
    }

    return updateResult;
}

public boolean updateStaffBankDetails(StaffBean bb)throws ServiceException {
    boolean updateResult = false;

    try {
        updateResult = bd.updateStaffBankDetails(bb);

        if (updateResult) {
            log.info("Service layer: Staff details for staffid '" + bb.getStaffid() + "' updated successfully.");
        } else {
            log.warn("Service layer: Staff with ID '" + bb.getStaffid() + "' not found for update.");
            log.error("Staff with ID " + bb.getStaffid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for staffid: " + bb.getStaffid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for staffid: " + bb.getStaffid(), sqlEx);
                log.error("A staff member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during staff update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during staff update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating staff for staffid: " + bb.getStaffid(), ex);
    }

    return updateResult;
}

public boolean deleteStaffDetails(StaffBean bbean) {
    boolean allDeletionsSuccessful = true; // Assume success initially

    String classID = bbean.getStaffid();
    
    // Handle null or empty input string
    if (classID == null || classID.trim().isEmpty()) {
        log.warn("Service: Attempt to delete staff with null or empty ID string. Returning false.");
        return false;
    }

    // Split the comma-separated string into individual IDs
    String[] idsToDelete = classID.split(",");

    // Iterate through each ID and attempt to delete it
    for (String id : idsToDelete) {
        String trimmedId = id.trim(); // Trim whitespace from each ID
        if (trimmedId.isEmpty()) {
            log.warn("Service: Encountered an empty ID in the comma-separated string. Skipping.");
            continue; // Skip empty strings that might result from extra commas
        }

        StaffBean currentDeleteBean = new StaffBean();
        currentDeleteBean.setStaffid(trimmedId); // Set the ID for the current deletion attempt

        // Call the DAO method, which now returns a boolean
        boolean currentDeletionStatus = bd.deleteStaffName(currentDeleteBean);

        if (currentDeletionStatus) {
            log.info("Service: Successfully processed deletion for staff name ID: " + trimmedId);
        } else {
            log.warn("Service: Failed to delete class name with ID: " + trimmedId + ". (DAO returned false)");
            allDeletionsSuccessful = false; // If even one deletion fails, the overall operation is not fully successful
        }
    }

    return allDeletionsSuccessful; // Return overall status
}

}

