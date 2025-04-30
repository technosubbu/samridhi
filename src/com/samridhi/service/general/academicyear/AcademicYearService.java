package com.samridhi.service.general.academicyear;

import java.util.List;


import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.dao.general.academicyear.AcademicYearDao;

public class AcademicYearService {
AcademicYearDao bd;
public AcademicYearService(){
	bd=new AcademicYearDao();
	
}
public AcademicyearBean createNewAcademicYear(AcademicyearBean bb)
{
	AcademicyearBean bbean=null;
	/*System.out.println("Department available: "+!isDepartmentAvailable(bb.getDepcode()));*/
	if(!isAcademicYearAvailable(bb.getAcademicyear()))
	{
		/*System.out.println("Department Name "+bb.getDepname());*/
		bbean=bd.create(bb);
		/*System.out.println("service Exit");*/
	}
return bbean;
}
public boolean isAcademicYearAvailable(String academicyear)
{
	/*System.out.println("service entry");*/
	AcademicyearBean b = null;
	try {
		b = bd.get(academicyear);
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
	}
//get all Brand list
public List<AcademicyearBean> getAcademicYearList()
{
	AcademicyearBean sb=new AcademicyearBean();
	return bd.getAcademicYearList(sb);
			
}
public List<AcademicyearBean> getStatusBasedAcademicYearList(String acstatus)
{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setStatus(acstatus);
	
	return bd.getStatusBasedAcademicYearList(sb);
			
}

public List<AcademicyearBean> getAcademicYearDetail(String acadid)

{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setAcadid(acadid);
	/*System.out.println(depid+" this is service layer");*/
	AcademicYearDao cd= new AcademicYearDao();
	return cd.getAcademicYearDetail(sb);
			
}

/*public List<AcademicyearBean> getEmpCodeIncre(String depid)

{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setAcadid(depid);
	AcademicYearDao cd= new AcademicYearDao();
	return cd.getEmpCodeIncre(sb);
	}*/

/*
public List<BrandBean> getBrandName(String sid)

{
	BrandBean sb=new BrandBean();
	sb.setSid(sid);
	System.out.println(sid);
	BrandDao cd= new BrandDao();
	return cd.getBrandNames(sb);
			
}*/
public AcademicyearBean updateAcademicYear(AcademicyearBean bb) {
	AcademicyearBean sbean=new AcademicyearBean();
	sbean=bd.updateAcademicYear(bb);
	return sbean;
}
//Delete Department Details
public AcademicyearBean deleteAcademicYear(AcademicyearBean bbean)
{
	AcademicyearBean bb=new AcademicyearBean();
	String ss=null;
	 ss=bbean.getAcadid();
	/* System.out.println("service Message: "+ss);*/
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setAcadid(arr[i]);
		  bb=bd.deleteAcademicYear(bb);
		 }
	
	return bb;
			
}
public int getActiveDepartmentCount(String statusname)
{
	AcademicyearBean bcb=new AcademicyearBean();
	bcb.setStatus(statusname);
	AcademicYearDao dd=new AcademicYearDao();
return dd.getActiveDepartmentCount(bcb);	
}
}

