package com.samridhi.service.general.staffcategory;

import java.sql.SQLException;
import java.util.List;





import org.apache.log4j.Logger;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;

import com.samridhi.dao.general.staffcategory.StaffCategoryDao;
import com.samridhi.dao.staffs.staffbasicdetails.StaffBasicDetails;
import com.samridhi.exception.DaoException;
import com.samridhi.exception.ServiceException;

public class StaffCategoryService {
	private static final long serialVersionUID = 1L;
	private static final Logger log = Logger.getLogger(StaffBasicDetails.class);
	
	
	StaffCategoryDao bd;
public StaffCategoryService(){
	bd=new StaffCategoryDao();
	
}
public StaffCategoryBean createNewStaffCategory(StaffCategoryBean bb)throws SQLException
{
	StaffCategoryBean bbean=null;
	/*System.out.println("Department available: "+!isVillnameAvailable(bb.getVillagename()));*/
	if(!isStaffCategoryAvailable(bb.getStaffcategory()))
	{
		
		bbean=bd.create(bb);
		/*System.out.println("service Exit");*/
	}
return bbean;
}
/*public boolean isStaffCategoryAvailable(String categoryname)
{
	System.out.println("service entry");
	StaffCategoryBean b = null;
	b.setStaffcategory(categoryname);
	try {
		b = bd.getAllStaffCategorylist(b);
	} catch (Exception e) {
		e.printStackTrace();
	}
	
	if(b!=null)
	{
		return true;	
	}
	else
	{
		return false;
	}
	}*/
public boolean isStaffCategoryAvailable(String categoryname) {
    StaffCategoryBean filterBean = new StaffCategoryBean(); // Correct: Instantiate the object
    filterBean.setStaffcategory(categoryname); // Now you can set its property

    List<StaffCategoryBean> matchingCategories = null; // 'getAllStaffCategorylist' returns a List
    try {
        // 'bd' is presumably an instance of a class that contains getAllStaffCategorylist
        // and should be initialized, e.g., via constructor injection or a factory.
        matchingCategories = bd.getAllStaffCategorylist(filterBean);
    } catch (Exception e) {
        e.printStackTrace(); // Log the exception properly instead of just printing stack trace
        // Consider re-throwing a custom exception or returning false on error
        return false; // If an error occurs, it means we couldn't verify availability
    }

    // If the list is not null and not empty, it means a matching category was found.
    return matchingCategories != null && !matchingCategories.isEmpty();
}
//get all Brand list
public List<StaffCategoryBean> getStaffCategoryList()
{
	StaffCategoryBean sb=new StaffCategoryBean();
	
	StaffCategoryDao sd= new StaffCategoryDao();
	
	return sd.getAllStaffCategorylist(sb);
			
}
public List<StaffCategoryBean> getActiveStaffCategoryList(String acstatus)
{
	StaffCategoryBean sb=new StaffCategoryBean();
	sb.setStatus(acstatus);
	StaffCategoryDao sd= new StaffCategoryDao();
	
	return sd.getAllStaffCategorylist(sb);
			
}

public List<StaffCategoryBean> getStaffcategoryDetail(String stcatid)
{
	StaffCategoryBean sb=new StaffCategoryBean();
	sb.setStcatid(stcatid);
	StaffCategoryDao cd= new StaffCategoryDao();
	return cd.getAllStaffCategorylist(sb);
			
}

/*public StaffCategoryBean updatestaffcategoryName(StaffCategoryBean bb) {
	StaffCategoryBean sbean=new StaffCategoryBean();
	sbean=bd.updatestaffcategoryName(bb);
	return sbean;
}*/

public boolean updatestaffcategoryName(StaffCategoryBean bb)throws ServiceException {
	
    boolean updateResult = false;

    try {
        updateResult = bd.updatestaffcategoryName(bb);

        if (updateResult) {
            log.info("Service layer: Staff Category details for updated successfully.");
        } else {
            log.warn("Service layer: Staff Category with id '" + bb.getStcatid() + "' not found for update.");
            log.error("Staff Category with ID " + bb.getStcatid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for Staff Category " + bb.getStcatid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for Staff Category: " + bb.getStcatid(), sqlEx);
                log.error("A Staff Category member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during Staff Category update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during Staff Category update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating Staff Category for class id: " + bb.getStcatid(), ex);
    }

    return updateResult;
}

//Delete Department Details
public boolean deleteStaffCategory(StaffCategoryBean bbean) {
    boolean allDeletionsSuccessful = true; // Assume success initially

    String stcatidsString = bbean.getStcatid();
    
    // Handle null or empty input string
    if (stcatidsString == null || stcatidsString.trim().isEmpty()) {
        log.warn("Service: Attempt to delete staff categories with null or empty ID string. Returning false.");
        return false;
    }

    // Split the comma-separated string into individual IDs
    String[] idsToDelete = stcatidsString.split(",");

    // Iterate through each ID and attempt to delete it
    for (String id : idsToDelete) {
        String trimmedId = id.trim(); // Trim whitespace from each ID
        if (trimmedId.isEmpty()) {
            log.warn("Service: Encountered an empty ID in the comma-separated string. Skipping.");
            continue; // Skip empty strings that might result from extra commas
        }

        StaffCategoryBean currentDeleteBean = new StaffCategoryBean();
        currentDeleteBean.setStcatid(trimmedId); // Set the ID for the current deletion attempt

        // Call the DAO method, which now returns a boolean
        boolean currentDeletionStatus = bd.deletestaffcategoryName(currentDeleteBean);

        if (currentDeletionStatus) {
            log.info("Service: Successfully processed deletion for StaffCategory ID: " + trimmedId);
        } else {
            log.warn("Service: Failed to delete StaffCategory with ID: " + trimmedId + ". (DAO returned false)");
            allDeletionsSuccessful = false; // If even one deletion fails, the overall operation is not fully successful
        }
    }

    return allDeletionsSuccessful; // Return overall status
}

public int getActivestaffcategoryNameCount(String statusname)
{
	StaffCategoryBean bcb=new StaffCategoryBean();
	bcb.setStatus(statusname);
	StaffCategoryDao dd=new StaffCategoryDao();
return dd.getActivestaffcategoryNameCount(bcb);	
}

public List<StaffCategoryBean> getStaffCodeIncre(String stcatid)

{
	StaffCategoryBean sb=new StaffCategoryBean();
	sb.setStcatid(stcatid);
	StaffCategoryDao cd= new StaffCategoryDao();
	return cd.getStaffCodeIncre(sb);
	}
}

