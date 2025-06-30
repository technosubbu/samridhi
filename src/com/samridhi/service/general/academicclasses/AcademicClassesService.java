package com.samridhi.service.general.academicclasses;

import java.sql.SQLException;
import java.util.List;

import org.apache.log4j.Logger;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.dao.general.academicclasses.AcademicClassDao;
import com.samridhi.dao.general.academicyear.AcademicYearDao;
import com.samridhi.dao.general.baseclassdao.BaseClassDao;
import com.samridhi.exception.DaoException;
import com.samridhi.exception.ServiceException;

public class AcademicClassesService {
	private AcademicClassDao academicYearDao;
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DbCon.class);
public AcademicClassesService(){
	this.academicYearDao=new AcademicClassDao();
	
}


public BaseClassBean assignStaffintoClasses(BaseClassBean bb) throws SQLException{
    // Use a single try-catch block to handle all potential issues
	String classidvalue=bb.getClaid();
	String staffidvalue=bb.getStaffid();
    try {
        // 1. Validate input
        if (bb == null || bb.getClaid() == null || bb.getClaid().isEmpty() || bb.getStaffid()==null || bb.getStaffid().isEmpty()) {
            // logger.error("Attempted to create base class with null or empty name.");
            log.error("Error: class name and staff selection cannot be null or empty."); // Placeholder for logger
            return null; // Indicate failure
        }
            
        // 2. Check for existence (business rule)
        // This method now also handles its own exceptions and returns false on error
        if (doesBaseClassExist(classidvalue,staffidvalue)) {
            // logger.warn("Attempted to create duplicate base class: {}", className);
            log.error("Warning: classname '" + classidvalue +staffidvalue+ "' already exists."); // Placeholder
            return null; // Indicate failure due to duplicate
        }

        // 3. Delegate to DAO for actual creation
        BaseClassBean createdBean = academicYearDao.assignStaffintoClass(bb);
        log.info("Info: Successfully created base class: " + createdBean.getBaseclassname()); // Placeholder
        return createdBean;

    }catch (Exception e) { // Catch any exception that might occur (from DAO, or unexpected)
        // Log the error for debugging and monitoring
        // logger.error("An unexpected error occurred while creating base class.", e);
        log.error("Critical Error: An unexpected error occurred while creating base class: " + e.getMessage()); // Placeholder
        
        return null; // Indicate general failure
    }
}

public boolean doesBaseClassExist(String classIDvalue,String staffIDvalue) {
    // Basic validation for the input name for the check
    if (classIDvalue == null || classIDvalue.isEmpty()||staffIDvalue == null || staffIDvalue.isEmpty()) {
        // logger.warn("Attempted to check existence with null or empty base class name.");
        log.error("Warning: Attempted to check existence with null or empty class name or staff name."); // Placeholder
        return false;
    }
    try {
       
        BaseClassBean b = academicYearDao.getAlreadyAssignedClassDetails(classIDvalue,staffIDvalue);
        return b != null; // True if found, false if not
    } catch (Exception e) {
       
        log.error("Error: Failed to check base class existence for  " + e.getMessage()); // Placeholder
       
        return false; // Cannot confirm existence due to error, so treat as not existing for this check
                      // (or you might throw a runtime exception if this is a critical failure)
    }
}


//get all Brand list
public List<BaseClassBean> getAllBaseClassesList(String value)
{
	BaseClassBean sb=new BaseClassBean();
	sb.setClaid(value);
	BaseClassDao sd= new BaseClassDao();
	
	return sd.getAllBaseClassesList(sb);
			
}

public boolean updateBaseClassDetails(BaseClassBean bb)throws ServiceException {
	BaseClassDao sd=new BaseClassDao();
	
	//System.out.println("service layer "+bb.getClaid()+" Class name "+bb.getBaseclassname());
    boolean updateResult = false;

    try {
        updateResult = sd.updateBaseClassNameDetails(bb);

        if (updateResult) {
            log.info("Service layer: class name details for updated successfully.");
        } else {
            log.warn("Service layer: class namd with id '" + bb.getClaid() + "' not found for update.");
            log.error("class name with ID " + bb.getClaid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for class id: " + bb.getClaid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for class id: " + bb.getClaid(), sqlEx);
                log.error("A class id member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during class name update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during class name update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating class name for class id: " + bb.getClaid(), ex);
    }

    return updateResult;
}
public boolean deleteBaseClass(BaseClassBean bbean) {
    boolean allDeletionsSuccessful = true; // Assume success initially

    String classID = bbean.getClaid();
    
    // Handle null or empty input string
    if (classID == null || classID.trim().isEmpty()) {
        log.warn("Service: Attempt to delete class name with null or empty ID string. Returning false.");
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

        BaseClassBean currentDeleteBean = new BaseClassBean();
        currentDeleteBean.setClaid(trimmedId); // Set the ID for the current deletion attempt

        // Call the DAO method, which now returns a boolean
        boolean currentDeletionStatus = academicYearDao.deleteBaseClassName(currentDeleteBean);

        if (currentDeletionStatus) {
            log.info("Service: Successfully processed deletion for class name ID: " + trimmedId);
        } else {
            log.warn("Service: Failed to delete class name with ID: " + trimmedId + ". (DAO returned false)");
            allDeletionsSuccessful = false; // If even one deletion fails, the overall operation is not fully successful
        }
    }

    return allDeletionsSuccessful; // Return overall status
}
public List<BaseClassBean> getBaseClassesNotInAnyActiveAcademicYear()
{
	
	
	return academicYearDao.getBaseClassesNotInAnyActiveAcademicYear();
			
}

public List<BaseClassBean> getAllAllreadyAssignedClasslist(BaseClassBean classBeanValue)
{
	
	return academicYearDao.getAllAllreadyAssignedClasslist(classBeanValue);
			
}
/*
public List<BaseClassBean> getActiveStaffCategoryList(String acstatus)
{
	BaseClassBean sb=new BaseClassBean();
	sb.setStatus(acstatus);
	StaffCategoryDao sd= new StaffCategoryDao();
	
	return sd.getStatusBasedstaffcategoryNameList(sb);
			
}

public List<BaseClassBean> getStaffcategoryDetail(String stcatid)
{
	BaseClassBean sb=new BaseClassBean();
	sb.setStcatid(stcatid);
	StaffCategoryDao cd= new StaffCategoryDao();
	return cd.getStaffcategoryDetail(sb);
			
}

public BaseClassBean updatestaffcategoryName(BaseClassBean bb) {
	BaseClassBean sbean=new BaseClassBean();
	sbean=bd.updatestaffcategoryName(bb);
	return sbean;
}
//Delete Department Details
public BaseClassBean deleteStaffCategory(BaseClassBean bbean)
{
	BaseClassBean bb=new BaseClassBean();
	String ss=null;
	 ss=bbean.getStcatid();
	 System.out.println("service Message: "+ss);
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setStcatid(arr[i]);
		  bb=bd.deletestaffcategoryName(bb);
		 }
	
	return bb;
}

public int getActivestaffcategoryNameCount(String statusname)
{
	BaseClassBean bcb=new BaseClassBean();
	bcb.setStatus(statusname);
	StaffCategoryDao dd=new StaffCategoryDao();
return dd.getActivestaffcategoryNameCount(bcb);	
}

public List<BaseClassBean> getStaffCodeIncre(String stcatid)

{
	BaseClassBean sb=new BaseClassBean();
	sb.setStcatid(stcatid);
	StaffCategoryDao cd= new StaffCategoryDao();
	return cd.getStaffCodeIncre(sb);
	}*/
}

