
<%
    response.setHeader("Cache-Control","no-cahe,no-store,must-revalidate");
    response.setHeader("Pragma","no-cache");
    response.setHeader("Expires","0");
    response.setDateHeader ("Expires", -1); 
   
     %>

<!DOCTYPE html>
<html>
<%@page language="java" pageEncoding="UTF-8" %>
<%@page import="java.io.PrintWriter"%>
<%@page import="java.util.ArrayList"%>
<%@page import="java.util.Iterator"%>
<%@page import="java.util.List"%>

<%@page import="com.samridhi.ant.bean.village.VillageBean"%>
<%@page import="com.samridhi.ant.service.village.VillageService"%>

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LOGANATHAN AGARBATHI</title>

  <!-- Font Awesome -->
  <link rel="stylesheet" href="css/all.min.css">
  <!-- Tempusdominus Bootstrap 4 -->
  <link rel="stylesheet" href="css/tempusdominus-bootstrap-4.min.css">
  
  <link rel="stylesheet" href="css/adminlte.min.css">
  <link rel="stylesheet" href="css/fontawesome.min.css">
  <link rel="icon" type="image/x-icon" href="img/collogo.jpg">
  <link rel="stylesheet" href="css/dataTables.bootstrap4.min.css">
  <link rel="stylesheet" href="css/responsive.bootstrap4.min.css">
  <link rel="stylesheet" href="css/sansuriya.css">
	
	<style>
	
	#scrolltobtn {
/*   display: none; */
  position: fixed;
  bottom: 20px;
  right: 30px;
  z-index: 99999999;
  font-size: 10px;
  border: none;
  outline: none;
  background-color: red;
  color: white;
  cursor: pointer;
  padding: 8px;
  border-radius: 50px;
}

#scrolltobtn:hover {
  background-color: #555;
}
body {
        background: #ececec;
        
    }
    /*Hidden class for adding and removing*/
    .lds-dual-ring.hidden {
        display: none;
    }


    /*Add an overlay to the entire page blocking any further presses to buttons or other elements.*/
    .overlay {
        position: fixed;
        top: 38%;
        left: 50%;
        width: 100%;
        height: 100vh;
        background: rgba(192,192,192,.8);
        z-index: 999;
        opacity: 1;
        transition: all 0.5s;
        z-index:3000;
    }

    /*Spinner Styles*/
    .lds-dual-ring {
        display: inline-block;
        width: 80px;
        height: 80px;
    }
    .lds-dual-ring:after {
        content: "";
        display: block;
        width: 64px;
        height: 64px;
        margin: 5% auto;
        border-radius: 50%;
        border: 6px solid #fff;
        border-color: #fff transparent #fff transparent;
        animation: lds-dual-ring 1.2s linear infinite;
    }
    @keyframes lds-dual-ring {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
    
    /* My company bar */
       .sansuriyabar.hidden{
      
		display: none;
		}
    .sansuriyabar
    {
       
    position:fixed;
    top: 38%;
    left: 38%;
        width: 50%;
    display:block;
    padding:5px;
    font-size:16px;
    line-height:16px;
    border-radius:30px;
    
    background: rgba(0,0,0,0.1);
    backdrop-filter: blur(10px);
      
    box-shadow:inset 0 1px 2px rgba(0,0,0,0.25),0 1px rgba(255,255,255,0.8);
    }
    .sansuriyabar span
    {
    position:relative;
    display:inline-block;
    vertical-align:middle;
    height:20px;
    border-radius:10px 10px;
    overflow:hidden;
    /* background-color: #f56982; */
    background-size: 100%;
    /*  background-image:linear-gradient(to bottom,#f2395a,#b90c2b); */
   /*  animation: sansuriyabar 10s infinite ease; */
    }
    .sansuriyabar span::after
    {
    position:absolute;
    top:0;
    left:0;
    right:0;
    bottom:0;
    content:"";
    background-size:100%;
    background-image:linear-gradient(45deg,#007bff 25%,
    								rgba(0,0,0,0) 25%,
    								rgba(0,0,0,0) 50%,
    								#007bff 50%,
    								#007bff 75%,
    								rgba(0,0,0,0) 75%,
    								rgba(0,0,0,0));
    								
    background-size:30px 30px;
    animation:sansuriyabar 0.8s infinite linear;
    }
    @keyframes sansuriyabar
    {
        0% {
            width: 0%;
        }
              
        100% {
            width: 100%;
        }
    }
    
 /*    @keyframes sansuriyabar-after
    {
     0% {
           background-position: 0 100%;
        }
        
        100% {
             background-position: 30px 100%;
        }
    } */
    

</style>
	
</head>
<body onload="noBack();" onpageshow="if(event.persisted) noBack();" class="hold-transition sidebar-mini layout-fixed">
<button id="scrolltobtn" title="Go to top">Top</button>
<%
String activesession=null;
 String user=null;
    if((session.getAttribute("uname"))==null)
    {
    	
    	response.sendRedirect(request.getContextPath()+"/index.html");
    	
    }
    else
    %>
<%
user = (String) session.getAttribute("uname");
RequestDispatcher dis;
String userName = null;
String cokname=null;
String sessionID = null;
String value=null;
Cookie[] cookies = request.getCookies();
if(cookies !=null){
for(Cookie cookie : cookies){
	if(cookie.getName().equals("cookiename")) cokname = cookie.getValue();
	if(cookie.getName().equals("JSESSIONID")) sessionID = cookie.getValue();
}
}
if(cokname==null)

 response.sendRedirect(request.getContextPath()+"/index.html");
%>
<div class="wrapper">



  <!-- Navbar -->
  <nav class="main-header navbar navbar-expand navbar-white navbar-light">
    <!-- Left navbar links -->
    <ul class="navbar-nav">
      <li class="nav-item">
        <a class="nav-link" data-widget="pushmenu" href="#" role="button"><i class="fas fa-bars"></i></a>
      </li>
      <li class="nav-item d-none d-sm-inline-block">
        <a href="#" class="nav-link" onclick="javascript:window.location='home.jsp'">Home</a>
      </li>
      <%-- <% SessionService ss=new SessionService();
  List<SessionBean> l=ss.getActiveSessionList();

	Iterator<SessionBean> itr=l.listIterator();
	while(itr.hasNext())
	{
		SessionBean sb=(SessionBean)itr.next();
		activesession=sb.getSession();
	%> --%>
      <li class="nav-item d-none d-sm-inline-block">
        <span class="nav-link"><%-- <%=sb.getSession()%> --%></span>
      </li>
      <%-- <%} 
                %> --%>
    </ul>

    <!-- Right navbar links -->
    <ul class="navbar-nav ml-auto">
    
           <!-- <li class="nav-item">
        <a class="nav-link" data-widget="fullscreen" href="#" role="button">
          <i class="fas fa-expand-arrows-alt"></i>
        </a>
        <div class="mb-4"><input type="checkbox" value="1" class="mr-1"><span>Dark Mode</span></div>
      </li> -->
      
      <li class="nav-item">
        <a class="nav-link" data-widget="fullscreen" href="#" role="button">
          <i class="fas fa-expand-arrows-alt"></i>
        </a>
      </li>

      <li class="nav-item d-none d-md-inline-block d-sm-inline-block p-0">
        <div class="form-inline my-2 my-lg-0" id="clockdiv">
        
        <label><div id="clock" class="form-inline my-2 my-lg-0 "></div></label>
        
        </div>
      </li>
      
      <li class="nav-item">
      <!-- <form class="form-inline my-2 my-lg-0"> -->
        <!-- <input class="form-control mr-sm-2" type="search" placeholder="Search"> -->
        
        <form action="LogoutServlet" method="post"><input type="submit" class="btn btn-outline-success" value="Logout" ></form>
      <!-- </form> -->
    </li>
    </ul>
  </nav>
  <!-- /.navbar -->

  <!-- Main Sidebar Container -->
  <aside class="main-sidebar sidebar-dark-primary elevation-4" style="background-color: #3e53a0"> <!-- dark -->
    <!-- Brand Logo -->
    <a href="" class="brand-link">
      <img src="img/collogo.jpg" alt="Logo" class="brand-image img-circle elevation-3" style="opacity: .8">
      <span class="brand-text font-weight-light">LA</span>
    </a>

    <!-- Sidebar -->
    <div class="sidebar">
      <!-- Sidebar user panel (optional) -->
      <div class="user-panel mt-3 pb-3 mb-3 d-flex">
        <div class="image">
          <img src="img/collogo.jpg" class="img-circle elevation-2" alt="User Image">
        </div>
        <div class="info">
          <a href="#" class="d-block" onclick="changeinadminpage()"><%=user %></a>
        </div>
      </div>

<!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
          <!-- Add icons to the links using the .nav-icon class
               with font-awesome or any other icon font library -->
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold;">
              <i class="fas fa-tachometer-alt"></i>
              <p>
                DASHBOARD
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-wrench nav-icon"></i>
                  <p>Settings
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
            
            <ul class="nav nav-treeview">
              <li class="nav-item" id="department">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Department</p>
                </a>
              </li>
              <li class="nav-item" id="village">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Village</p>
                </a>
              </li>  
            </ul>
          </li>
          
          </ul>
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-users nav-icon"></i>
                  <p>General
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
            
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-hand-holding-usd nav-icon"></i>
                  <p>PF
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="setpfamount">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>SET PF AMOUNT</p>
                    </a>
                  </li>
                 <li class="nav-item" id="addemppfamt">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Add Employees to PF</p>
                </a>
                </li>
                 <li class="nav-item" id="pfemplist">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>PF Employees List</p>
                </a>
                </li>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-hand-holding-usd nav-icon"></i>
                  <p>INSURANCE
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="insamount">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>SET INSURANCE AMOUNT</p>
                    </a>
                  </li>
                 <li class="nav-item" id="addempinsamt">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Add Employees to INSURANCE</p>
                </a>
                </li>
                 <li class="nav-item" id="insemplist">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>INS Employees List</p>
                </a>
                </li>
                </ul>
                </ul>
                
                </li>
                </ul>
                 <!-- <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-th nav-icon"></i>
                  <p>Calendar Events
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
            
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-hand-holding-usd nav-icon"></i>
                  <p>PF
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                 <li class="nav-item" class="btn btn-primary" id="caleventpage">
            	<a href="#" class="nav-link">
              	<i class="nav-icon fas fa-th"></i>
              	<p>
                Calendar Events
              	  <span class="right badge badge-danger">New</span>
              	</p>
            	</a>
          		</li>
          		</ul>
          		</li>
          		</ul> -->
          		
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#0c14b7;font-weight: bold;">
              <i class="fas fa-user-circle"></i>
              <p>
                EMPLOYEES
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>PERSONAL INFORMATION
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
            <ul class="nav nav-treeview">
              <li class="nav-item" id="empdetails">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>EMP. DETAILS</p>
                </a>
              </li>
              
               <li class="nav-item" id="deptbaseempdetails">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>DEPARTMENT BASE EMP. DETAILS </p><!-- <span class="right badge badge-danger">New</span> -->
                </a>
                
              </li>
              
              <li class="nav-item" id="shiftempdet">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>SHIFT EMP. DEPT. </p><!-- <span class="right badge badge-danger">New</span> -->
                </a>
                
              </li>
              
              <!-- <li class="nav-item" id="empphoto">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>ADD EMP. PHOTO</p>
                </a>
              </li> 
              <li class="nav-item" id="empimguppage">
                <a href="#" class="nav-link">
                  <i class="far fa-circle nav-icon"></i>
                  <p>EMP. IMG UPDATE</p>
                </a>
              </li> -->
              </ul>
              </li>
             </ul>
                         
              <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>SALARY TYPE
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="empsalarytype">
                <a href="#" class="nav-link"> 
                  <i class="far fa-circle nav-icon"></i>
                  <p>ADD EMP. Salary Type</p>
                </a>
              </li>
              
              <li class="nav-item" id="upempsalarytype">
                <a href="#" class="nav-link"> 
                  <i class="far fa-circle nav-icon"></i>
                  <p>Update EMP. Sal. Type</p>
                </a>
              </li>
              
              
              <li class="nav-item" id="empbankinfo">
                <a href="#" class="nav-link"> 
                  <i class="far fa-circle nav-icon"></i>
                  <p>EMPLOYEE BANK DETAILS</p>
                </a>
              </li>
              </ul>
              </li>
              </ul>
              
              <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>OLD EMPLOYEES
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                 <ul class="nav nav-treeview">
              <li class="nav-item" id="quitempdetails">
                <a href="#" class="nav-link"> 
                  <i class="far fa-circle nav-icon"></i>
                  <p>QUITED EMPLOYEE DETAILS</p>
                </a>
              </li>
                    </ul>    
              </li>
            </ul>
          </li>
          
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold;">
              <i class="fas fa-vest-patches"></i> 
              <p>
                MACHINE OPERATOR KG ENTRY 
                <i class="right fas fa-angle-left"></i>
                <span class="right badge badge-danger">New</span>
                
              <%-- <div>
                <% DailyKGEntryService sds=new DailyKGEntryService();
    				String c=sds.getTodayEmployeeCount(); %>
                            
               &nbsp; &nbsp; &nbsp; &nbsp;
                       <span id="alass" title="Today getting" class="badge badge-success right"><%=c%></span>
                       &nbsp; &nbsp; &nbsp; &nbsp;
                       
                         <%EmployeeDetailsService sd2=new EmployeeDetailsService();
    int an=sd2.getNotInKGEmployeeCount("active"); %>
                       
                       <span id="notgetting" title="Not Getting" class="badge badge-danger right"><%=an%></span>
                       
                       
                        <%MOAttendanceService sd123=new MOAttendanceService();
    String a12=sd123.getTodayAbsentListCount(); %>
                       
                       <span id="alaprovedd1" title="With permission leave taken" class="badge badge-info right"><%=a12%></span>
                       
                       
                        <%EmployeeDetailsService sd11=new EmployeeDetailsService();
    String a11=sd11.getTodaynotPermissiontakingCount(); %>
                       
                       <span id="alaprovedd" title="With out permission leave taken" class="badge badge-light right"><%=a11%></span>
                       &nbsp; &nbsp; &nbsp; &nbsp;
                       
                       <%EmployeeDetailsService sd=new EmployeeDetailsService();
    int a=sd.getActiveMOEmployeeCount("active"); %>
                       
                       <span id="alaproved" title="Total Machine Operator" class="badge badge-warning right"><%=a%></span>
                       
                      
                        
                </div> --%>
                
              </p>
              
            </a>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>FRESH
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="todayquickentry">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>Today Quick ENTRY</p>
                </a>
              </li>
              
              <li class="nav-item" id="dailybulkkg">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>BULK ENTRY</p>
                </a>
              </li>
                       <li class="nav-item" id="dailykgvalueupdate">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE KG ENTRY</p>
                </a>
              </li>  
              </ul>
              </li>
              
            </ul>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Return KG
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                          
              <li class="nav-item" id="retkgentry">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>RETURN KG ENTRY</p>
                </a>
              </li>
              
              <li class="nav-item" id="upkgentry">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE KG ENTRY</p>
                </a>
              </li>  
              
              </ul>
              </li>
              
            </ul>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>KG Amount Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="fixprice">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Per KG Price</p>
                </a>
                </li> 
                 <li class="nav-item" id="addemptokgprice">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Add Emp. to KG Fix</p>
                </a>
                </li> 
                 <li class="nav-item" id="empkgamountfix">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>KG Amount Fix Emp. List</p>
                </a>
                </li>
                
                </ul>
                </li>
                </ul>
            
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Machine Profile
                  <span class="right badge badge-danger">New</span>
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="machinedetail">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Machine Details</p>
                </a>
                </li> 
                 
                
                
                </ul>
                </li>
                </ul>
            
          </li>
          
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#0c14b7;font-weight: bold;">
              <i class="fas fa-vest-patches"></i> 
              <p>
                BINDING DEPARTMENT
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>FRESH
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="quickstandentry">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>Today Quick ENTRY</p>
                </a>
              </li>
              
              <li class="nav-item" id="dailybulkstand">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>BULK ENTRY</p>
                </a>
              </li>
                       <li class="nav-item" id="dailystandvalueupdate">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE STAND ENTRY</p>
                </a>
              </li>  
              </ul>
              </li>
              
            </ul>
            
           
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>STAND Amount Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="fixstandprice">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Per STAND Price</p>
                </a>
                </li> 
                 <li class="nav-item" id="addemptostandprice">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Emp. AMOUNT Fix</p>
                </a>
                </li> 
                 <li class="nav-item" id="empstandamountfix">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Fixing Amount Emp. List</p>
                </a>
                </li>
                
                </ul>
                </li>
                </ul>
            
          </li>
          
          
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold;">
              <i class="fas fa-vest-patches"></i> 
              <p>
                TECHNICAL TEAM
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>ATTENDANCE
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="ttattendance">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>Add Attendance</p>
                </a>
              </li>
              
              <!-- <li class="nav-item" id="">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>BULK ATTENDANCE</p>
                </a>
              </li> -->
                       <li class="nav-item" id="updateattendance">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE ATTENDANCE</p>
                </a>
              </li>  
              </ul>
              </li>
              
            </ul>
            
           
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Salary Amount Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="fixttsalaryamount">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Amount List</p>
                </a>
                </li> 
                 <li class="nav-item" id="addemptosalary">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Emp. AMOUNT Fix</p>
                </a>
                </li> 
                 <li class="nav-item" id="empsalamtdetails">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Fixing Amount Emp. List</p>
                </a>
                </li>
                
                </ul>
                </li>
                </ul>
            
          </li>
         
          <li class="nav-item">
            <a href="#" class="nav-link" style="background:#0c14b7;font-weight: bold;">
              <i class="fas fa-vest-patches"></i> 
              <p>
                PACKING DEPARTMENT
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>ATTENDANCE
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="pdattendance">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>Add Attendance</p>
                </a>
              </li>
              
            <li class="nav-item" id="pdupdateattendance">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE ATTENDANCE</p>
                </a>
              </li>  
              </ul>
              </li>
              
            </ul>
            
            <ul class="nav nav-treeview">
            
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>LOADING/UNLOADING
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
              <li class="nav-item" id="pdloadunload">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-bag nav-icon"></i>
                  <p>Entry</p>
                </a>
              </li>
              
           <!--  <li class="nav-item" id="pdupdateattendance">
                <a href="#" class="nav-link">
                  <i class="fa fa-shopping-basket nav-icon"></i>
                  <p>UPDATE ATTENDANCE</p>
                </a>
              </li>  --> 
              </ul>
              </li>
              
            </ul>
           
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Salary Amount Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="fixpdsalaryamount">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Amount List</p>
                </a>
                </li> 
                 <li class="nav-item" id="addpdemptosalary">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Emp. AMOUNT Fix</p>
                </a>
                </li> 
                 <li class="nav-item" id="pdempsalamtdetails">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Fixing Amount Emp. List</p>
                </a>
                </li>
                
                </ul>
                </li>
                </ul>
            
          </li>
         
          
          
          <li class="nav-item">
           <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold;">
              <i class="fas fa-handshake"></i> 
              <p>
                Advance
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            <!-- <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Machine Operator
                  <i class="fas fa-angle-left right"></i></p>
                </a> -->
                <ul class="nav nav-treeview">
                <li class="nav-item" id="advanceentry">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Add Advance</p>
                    </a>
                  </li>
                 <li class="nav-item" id="empadhis">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Update Advance</p>
                </a>
                </li>
                
                <li class="nav-item" id="empadhisdetail">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Advance History</p>
                </a>
                </li>
                
                </ul>
                <!-- </li>
                </ul> -->
            
            </li>
          
          
          
          <li class="nav-item">
           <a href="#" class="nav-link" style="background:#0c14b7;font-weight: bold;">
              <i class="fas fa-money-check-alt"></i>
              <p>
                SALARY
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
             
                      <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>MO Salary Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="fixsalary">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Pay Salary</p>
                </a>
                </li> 
                  <li class="nav-item" id="empsetholdforsal">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Set Hold Salary</p>
                </a>
                </li> 
                
                 <li class="nav-item" id="moholdsalreleased">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Hold Salary to Released</p>
                </a>
                </li> 
                
                </ul>
                
                </li>
                </ul>
                   
                   <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>BD Salary Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="bdfixsalary">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Pay Salary</p>
                </a>
                </li> 
                  <li class="nav-item" id="bdempholdsal">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Set Hold Salary</p>
                </a>
                </li> 
                
                 <li class="nav-item" id="bdholdsalrel">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Hold Salary to Released</p>
                </a>
                </li> 
                
                </ul>
                
                </li>
                </ul>
                      
                <ul class="nav nav-treeview">
              	<li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>TT Salary Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="ttempsalfix">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Pay Salary</p>
                </a>
                </li> 
                  <li class="nav-item" id="ttempholdsal">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Set Hold Salary</p>
                </a>
                </li> 
                
                 <li class="nav-item" id="ttholdsalreleased">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Hold Salary to Released</p>
                </a>
                </li> 
                
                </ul>
                
                </li>
                </ul>
                      
                      <ul class="nav nav-treeview">
              	<li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>PD Salary Fix
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
               <li class="nav-item" id="pdempsalfix">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Pay Salary</p>
                </a>
                </li> 
                  <li class="nav-item" id="pdempholdsal">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Set Hold Salary</p>
                </a>
                </li> 
                
                 <li class="nav-item" id="pdholdsalreleased">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Hold Salary to Released</p>
                </a>
                </li> 
                
                <li class="nav-item" id="pddividesalary">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Share Salary to Relatives</p>
                </a>
                </li>
                
                </ul>
                
                </li>
                </ul>
                      
               	</li>
               
               <li class="nav-item">
           <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold;">
              <i class="far fa-file-excel"></i>
              <p>
                Report
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Machine Operator
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                
            
            <ul class="nav nav-treeview">
               
              
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    MO KG Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                 <!--  <li class="nav-item" id="todaykgreprt">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Today Report</p>
                    </a>
                  </li> -->
                   <li class="nav-item" id="datekgreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Date Report</p>
                    </a>
                  </li>
                  <li class="nav-item" id="daterangekgreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>MO Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getsalaryreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <li class="nav-item" id="getsalarybankreport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li>
                
                <!--  <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Name Report</p>
                </a>
                </li> -->
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Binding Department
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                         
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    BD Stand Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                 <!--  <li class="nav-item" id="">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Today Report</p>
                    </a>
                  </li> -->
                   <li class="nav-item" id="datestandreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Based Report</p>
                    </a>
                  </li>
                  <li class="nav-item" id="daterangestandreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>BD Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getbdsalreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <li class="nav-item" id="getbdsalarybankreport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li>
                
                
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Technical Team
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                
            
            <ul class="nav nav-treeview">
                           
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    Attendance Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                 
                   <li class="nav-item" id="ttdatesessreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Session Report</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="ttdatedatereport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Date Report</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="ttdaterangreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>TT Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="ttgetsalaryreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <!-- <li class="nav-item" id="">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li> -->
                
                <!--  <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Name Report</p>
                </a>
                </li> -->
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Packing Department
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                
            
            <ul class="nav nav-treeview">
                           
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    Attendance Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                 
                   <li class="nav-item" id="pddatesessreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Session Report</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="pddatedatereport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Date Report</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="pddaterangreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>PD Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="pdgetsalaryreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                                 
                <!--  <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Name Report</p>
                </a>
                </li> -->
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Bank Report
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Bank Name Report</p>
                </a>
                </li>
                </ul>
               </li>
               
                </ul>
                </li>
                
                <!-- Voucher Generation -->
                
                <li class="nav-item">
           <a href="#" class="nav-link" style="background:#0c14b7;font-weight: bold;">
              <i class="far fa-file-excel"></i>
              <p>
                VOUCHER
                <i class="right fas fa-angle-left"></i>
              </p>
            </a>
            
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>EMPLOYEES
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                
            
            <ul class="nav nav-treeview">
               
              
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    COMMON
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                   <li class="nav-item" id="advancevoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>ADVANCE</p>
                    </a>
                  </li>
                   <li class="nav-item" id="pfvoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>PF</p>
                    </a>
                  </li>
                  <li class="nav-item" id="insurancevoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>INSURANCE</p>
                    </a>
                  </li>
                  <li class="nav-item" id="salaryvoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>MO SALARY</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="bdsalaryvoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>BD SALARY</p>
                    </a>
                  </li>
                  
                   <li class="nav-item" id="ttsalaryvoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>TT SALARY</p>
                    </a>
                  </li>
                  
                   <li class="nav-item" id="pdsalaryvoucher">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>PD SALARY</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
                <!-- <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>BINDING DEPARTMENT
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getsalaryreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <li class="nav-item" id="getsalarybankreport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li>
                
                 <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Name Report</p>
                </a>
                </li>
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Binding Department
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                         
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    BD Stand Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                  <li class="nav-item" id="">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Today Report</p>
                    </a>
                  </li>
                   <li class="nav-item" id="datestandreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Based Report</p>
                    </a>
                  </li>
                  <li class="nav-item" id="daterangestandreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul> -->
                </li>
                </ul>
                <!-- <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>BD Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getbdsalreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <li class="nav-item" id="getbdsalarybankreport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li>
                
                
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Technical Team
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                
            
            <ul class="nav nav-treeview">
                           
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>
                    Attendance Report
                    <i class="fas fa-angle-left right"></i>
                  </p>
                </a>
                 <ul class="nav nav-treeview">
                 
                   <li class="nav-item" id="ttdatesessreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Session Report</p>
                    </a>
                  </li>
                  <li class="nav-item" id="ttdatedatereport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Single Date Report</p>
                    </a>
                  </li>
                  
                  <li class="nav-item" id="ttdaterangreport">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Date Range Report</p>
                    </a>
                  </li>
                  
                  </ul>
                </li>
                </ul>
            -->     <!-- <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>TT Salary Report
                  <i class="fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Get Salary Report</p>
                    </a>
                  </li>
                 <li class="nav-item" id="">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Report</p>
                </a>
                </li>
                
                 <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Salary Bank Name Report</p>
                </a>
                </li>
                </ul>
                </ul>
                </ul>
                
                <ul class="nav nav-treeview">
              <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-people-arrows nav-icon"></i>
                  <p>Bank Report
                  <i class="nav-icon fas fa-angle-left right"></i></p>
                </a>
                <ul class="nav nav-treeview">
                <li class="nav-item" id="getbanknamereport">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Bank Name Report</p>
                </a>
                </li>
                </ul>
               </li>
               
                </ul> -->
                </li>
                <!-- End of Voucher Generation -->
                
                <li class="nav-item">
           <%-- <a href="#" class="nav-link" style="background:#5a75d7;font-weight: bold; color:white">
              <i class="fas fa-handshake"></i> 
              <p>
                LEAVE / PERMISSION
                <i class="right fas fa-angle-left"></i>
                
                <%MOAttendanceService sd123456=new MOAttendanceService();
    String a123=sd123456.getTodayAppliedCount(); %>
                       
                       <span id="alaproved" title="Total Machine Operator" class="badge badge-warning right"><%=a123%></span>
              </p>
            </a> --%>
            
                <ul class="nav nav-treeview">
                <!-- <li class="nav-item" id="mopermission">
                    <a href="#" class="nav-link">
                      <i class="far fa-circle nav-icon"></i>
                      <p>Permission</p>
                    </a>
                  </li> -->
                 <li class="nav-item" id="moleave">
                <a href="#" class="nav-link">
                    <i class="far fa-circle nav-icon"></i>
                  <p>Leave</p>
                </a>
                </li>
                                
                </ul>
                
            
            </li>
                
                <li class="nav-item">
                <a href="#" class="nav-link">
                  <i class="fas fa-th"></i>
                  <p>Calendar Events
                  
                  <!-- <i class="fas fa-angle-left right "></i> --><span class="right badge badge-danger">New</span></p>
                </a>
            
            <ul class="nav nav-treeview">
             
                 <li class="nav-item" class="btn btn-primary" id="caleventpage">
            	<a href="#" class="nav-link">
              	<i class="nav-icon fas fa-th"></i>
              	<p>
                Calendar Events
              	  
              	</p>
            	</a>
          		</li>
          		</ul>
          		</li>
                
                </ul>
                
           
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>

  <!-- Content Wrapper. Contains page content -->
  <div id="pagemaincontent" class="content-wrapper">
    <!-- Content Header (Page header) -->
    <div class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="m-0">Dashboard</h1>
          </div><!-- /.col -->
          <!-- <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><a.content-wrapper href="#">Home</a></li>
              <li class="breadcrumb-item">Dashboard v1</li>
            </ol>
          </div> --><!-- /.col -->
        </div><!-- /.row -->
      </div><!-- /.container-fluid -->
    </div>
    <!-- /.content-header -->

    <!-- Main content -->
    <section class="content">
     <!--  <div class="container-fluid"> -->
        <!-- Small boxes (Stat box) -->
        <%-- <div class="row">
          <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-info">
              <div class="inner">
                <h5><% DepartmentService ds=new DepartmentService();
                  int m=ds.getActiveDepartmentCount("active"); %>
                  <%=m%> 
                  <U>
                  MACHINE OPERATOR ATTENDANCE
                  </U>
                  </h5>
                  
                  <div class="row">
                  <div class="col-md-4">
                  PRESENT
                  </div>
                  <div class="col-md-4">
                  ABSENT
                  </div>
                  <div class="col-md-4">
                  TOTAL
                  </div>
                  </div>
                  
                   <div class="row">
                  <div class="col-md-4">
                  <H5><%=c%></H5>
                  </div>
                  <div class="col-md-4">
                  <% DailyKGEntryService motoab=new DailyKGEntryService();
    				String tal=motoab.getTodayAbsentCount(); %>
                  <H5><%=tal %></H5>
                  </div>
                  <div class="col-md-4">
                 <H5><%=a%></H5>
                  </div>
                  </div>

                <!-- <p>Total Department</p> -->
              </div>
              <div class="icon">
                <i class="ion ion-bag"></i>
              </div>
              <!-- <a href="#" class="small-box-footer">More info <i class="fas fa-arrow-circle-right"></i></a> -->
            </div>
          </div>
          <!-- ./col -->
          <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-success">
              <div class="inner">
                <h5><% VillageService ts=new VillageService();
		int j=ts.getActiveVillageCount("active");%>
	<%=j%><U>
		TECHNICAL TEAM ATTENDANCE
		</U>
	</h5>
				<div class="row">
                  <div class="col-md-4">
                  PRESENT (M/A)
                  </div>
                  <div class="col-md-4">
                  ABSENT (M/A)
                  </div>
                  <div class="col-md-4">
                  TOTAL
                  </div>
                  </div>
                  
                   <div class="row">
                  <div class="col-md-4">
                   <% String ttmorpre=motoab.getTTMorningPresentCount(); %>
                   <% String ttnoonpre=motoab.getTTnoonPresentCount(); %>
                  
                  <H5><%=ttmorpre %> / <%=ttnoonpre %></H5>
                  </div>
                  <div class="col-md-4">
                  
                 <% String ttmorabt=motoab.getTTMorningAbsentCount(); %>
                 <% String ttnoonabt=motoab.getTTnoonAbsentCount(); %>
                 
                  <H5><%=ttmorabt %> / <%=ttnoonabt %></H5>
                  </div>
                  <div class="col-md-4">
                   <%
    			int attl=sd.getActiveTTEmployeeCount("active"); %>
                 <H5><%=attl %></H5>
                  </div>
                  </div>

                <!-- <p>Total Village</p> -->
              </div>
              <div class="icon">
                <i class="ion ion-stats-bars"></i>
              </div>
              <!-- <a href="#" class="small-box-footer">More info <i class="fas fa-arrow-circle-right"></i></a> -->
            </div>
          </div>
          <!-- ./col -->
          
           <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-warning">
              <div class="inner">
                <h5> <%
    int apdl=sd.getActiveEmployeeCount("active"); %><%=i%>
    <U>
    PACKING DEPARTMENT ATTENDANCE</U>
     </h5>
<div class="row">
                  <div class="col-md-4">
                  PRESENT (M/A)
                  </div>
                  <div class="col-md-4">
                  ABSENT (M/A)
                  </div>
                  <div class="col-md-4">
                  TOTAL
                  </div>
                  </div>
                  
                   <div class="row">
                   <div class="col-md-4">
                  
                  <% String pdmorpre=motoab.getPDMorningPresentCount(); %>
                  <% String pdnoonpre=motoab.getPDnoonPresentCount(); %>
                   <H5><%=pdmorpre %> / <%=pdnoonpre %></H5>
                  </div>
                  
                  <div class="col-md-4">
                 <% String pdmorabt=motoab.getPDMorningAbsentCount(); %>
                 <% String pdnoonabt=motoab.getPDnoonAbsentCount(); %>
                 
                  <H5><%=pdmorabt %> / <%=pdnoonabt %></H5>
                  </div>
                  <div class="col-md-4">
                   <%
    				int pdl=sd.getActivePDEmployeeCount("active"); %>
                 <H5><%=pdl%></H5>
                  </div>
                  </div>
                <!-- <p>Total Employees</p> -->
              </div>
              <div class="icon">
                <i class="ion ion-person-add"></i>
              </div>
             
            </div>
          </div>
          <!-- ./col -->
         
          
          <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-info">
              <div class="inner">
                <h3><%DailyStandEntryService das=new DailyStandEntryService();
    String s=das.getTodayStandCount(); %><%=s%></h3>

                <p>Today Stands</p>
              </div>
              <div class="icon">
                <i class="ion ion-pie-graph"></i>
              </div>
             
            </div>
          </div>
          
          <!-- ./col -->
           <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-info">
              <div class="inner">
                <h3>&#x20b9;<% AdvanceService ts2=new AdvanceService();
                int j2=0;
                j2=ts2.getTodayAdvanceCount();%>
			 <%=j2%> 
</h3>

                <p>Today total Advance</p>
              </div>
              <div class="icon">
                <i class="ion ion-stats-bars"></i>
              </div>
              <!-- <a href="#" class="small-box-footer">More info <i class="fas fa-arrow-circle-right"></i></a> -->
            </div>
          </div>
          <!-- ./col -->
          <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-success">
              <div class="inner">
                <h3>&#x20b9;<% AdvanceService ts1=new AdvanceService();
                int j1=0;      
				j1=ts1.getAdvanceCount();%>
 <%=j1%>
</h3>

                <p>Total Advance this month</p>
              </div>
              <div class="icon">
                <i class="ion ion-stats-bars"></i>
              </div>
              <!-- <a href="#" class="small-box-footer">More info <i class="fas fa-arrow-circle-right"></i></a> -->
            </div>
          </div>
          
         
          
           <div class="col-lg-4 col-6">
            <!-- small box -->
            <div class="small-box bg-danger">
              <div class="inner">
                <h3><%DailyKGEntryService sds1=new DailyKGEntryService();
    String k=sds1.getTodayKGCount(); %><%=k%></h3>

                <p>Machine Operator's Today Total Kgs.</p>
              </div>
              <div class="icon">
                <i class="ion ion-pie-graph"></i>
              </div>
             
            </div>
          </div>
          
          <!-- ./col -->
        </div> --%>
        <!-- /.row -->
      
        <!-- </div> -->
        <!-- /.row (main row) -->
      <!-- /.container-fluid -->
    </section>
    <!-- /.content -->
    
    <!-- calender page
    
    <section class="content">
 
 <div class="row">
 <div class="col-md-12">
   <div class="card">
   <div class="card-header">
   
                  <div class="card-tools">
                   <button type="button" class="btn btn-tool" data-card-widget="collapse">
                    <i class="fas fa-minus"> </i>
                  </button>
                  <button type="button" class="btn btn-tool" data-card-widget="remove">
                    <i class="fas fa-times"></i>
                  </button>
                  
                  </div>
                  <div class="card-tools">
   <div class="col">
   <button type="button" class="btn btn-block btn-danger" id="calbutton"> Refresh </button>
  
                 
                  </div>
                  </div>
 <h3 class="card-title">Calendar Events</h3>
 </div>
              <div class="card-body p-0">
                THE CALENDAR
                <div id="calendarvaluepresent"></div>
              </div>
              /.card-body
            </div>
   </div>

 </div>
 
 </section> -->
   
   <!-- <section class="content">
   <div class="row">
   <div class="col-md-12">
 <div class="card">
  <div class="card-header">
 <h3 class="card-title">Today Morning Absentees Count List</h3>
 </div>
 <div class="card-body">
 <div id="chartview" style="width: 900px; height: 500px;"></div>

 </div>
 </div>
 </div>
 
    
   
   </div>
   
   </section> -->
    
    <%-- <section class="content">
   <div class="row">
   
 
    <div class="col-md-3">
 <div class="card">
 <div class="card-header">
 <div class="card-tools">
                   <button type="button" class="btn btn-tool" data-card-widget="collapse">
                    <i class="fas fa-minus"> </i>
                  </button>
                  <button type="button" class="btn btn-tool" data-card-widget="remove">
                    <i class="fas fa-times"></i>
                  </button>
                  
                  </div>
 <h3 class="card-title">Academic Student List</h3>
 </div>
 <div class="card-body">
 <% StudentDetailsService ss1=new StudentDetailsService();
 String statusvalue="active";
 List<StudentBean> l1=ss1.getDeptBasedStudentCountList(statusvalue);

	Iterator<StudentBean> itr1=l1.listIterator();
	while(itr1.hasNext())
	{
		StudentBean sb=(StudentBean)itr1.next();
		
		
	%>
 <div class="info-box mb-3 bg-info">
              <!-- <span class="info-box-icon"><i class="fas fa-tag"></i></span> -->

              <div class="info-box-content">
                <span class="info-box-text"><h5><%=sb.getDepartment() %></h5>  Total <b><%=sb.getCount()%></b></span> 
                <span class="info-box-number"><%=sb.getCount()%></span>
              </div>
              <!-- /.info-box-content -->
            </div>
            <%} %>
        
 </div>
 </div>
 </div>
   
   </div>
   
   </section> --%>
    
    
  </div>
  
<!--  <div id="loader" class="lds-dual-ring hidden overlay"></div> -->
<div id="loader" class="sansuriyabar hidden">
    <span data-label="loading please wait..." style="width:100%"></span>
  </div>

  <!-- /.content-wrapper -->
  
 <!--  <div id="sidebar-overlay"></div> new overlay for dark mode -->
  
  <footer class="main-footer">
    <strong>Copyright &copy; 2022-2023 <a href="#">SANSURIYA</a>.</strong>
    All rights reserved.
    <div class="float-right d-none d-sm-inline-block">
      <b>Version</b> 4.9.8   
    </div>
    
  </footer>

 </div>
<!-- ./wrapper -->

<!-- jQuery -->
<script src="js/jquery/jquery.js"></script>
<script src="js/jquery/jquery.min.js"></script>
<!-- jQuery UI 1.11.4 -->
<script src="js/jquery-ui/jquery-ui.min.js"></script>
<!-- Resolve conflict in jQuery UI tooltip with Bootstrap tooltip -->
<script>
  $.widget.bridge('uibutton', $.ui.button)
  
</script>
<script src="js/bootstrap.bundle.min.js"></script>


<script src="js/jquery.dataTables.min.js"></script>
<script src="js/dataTables.bootstrap4.min.js"></script>
<script src="js/dataTables.responsive.min.js"></script>
<script src="js/responsive.bootstrap4.min.js"></script>
<!-- Tempusdominus Bootstrap 4 -->
<script src="js/moment.min.js"></script>
<!-- <script src="https://www.gstatic.com/charts/loader.js"></script> -->
<script src="js/tempusdominus-bootstrap-4.min.js"></script>

<!-- AdminLTE App -->
<script src="js/adminlte.js"></script>
<!-- AdminLTE for demo purposes -->

<script src="js/jquery-validation/jquery.validate.js" type="text/javascript"></script>
<script src="js/jquery-validation/jquery.validate.min.js" type="text/javascript"></script>
<script src="js/jquery-validation/additional-methods.js" type="text/javascript"></script>
<script src="js/form-validation.js" type="text/javascript"></script>
<script src="js/client.js" type="text/javascript"></script>

<!-- <script type="text/javascript">
	 google.charts.load('current', {
		  packages: ['corechart']
		}).then(drawChart);

		$(window).resize(drawChart);

		function drawChart() {
			$('.chartviewafn').remove();
			var s = '';
			var value;
			var mrnvalue=2;
			var mrnstatus="absent";
			 $.ajax({
				
				 cache: false,
				    type: 'POST',
				    url: 'SessionBasedAttendanceCount2',
				    success: function(data) { 
				    	 value = data;
				    	 
				    	 if(value.length==0){
				    		 
					    	  $('#chartviewafn').after(' <div class="chartviewafn"><div class="form-group"><label>Today No Absents</label></div></div>');
					    	  
					      }
					      s = '[';

					      $.each(value, function(index, v) {
					        s += '["' + v.classname + '", ' + v.abcount + ',"' + v.abcount + '"],';
					      });
					      var d = s.slice(0, -1)
					      d += ']';
					       var datavlue=JSON.parse(d);
					       
					      var data = new google.visualization.DataTable(datavlue);
					      
					    	 data.addColumn('string', 'Element');
						      data.addColumn('number', 'Count');
						     data.addColumn({ type: "string",role: "annotation" })
					      data.addRows(datavlue);
					      
					      var options = {
					    		
					    		title: 'Class wise student Absent Chart',
					                   
					    		  hAxis: {
					    	          title: 'Total Absents',
					    	          minValue: 0
					    	        },
					    		  vAxis: {
					    	          title: 'Class Name'
					    	        },bar: {groupWidth: "20%"},
					    	        legend: { position: "left" },
					    	        seriesType: 'bars',
					    	        series: {5: {type: 'line', lineWidth: 0}}, 
					                
					     };

						  var chart = new google.visualization.BarChart(document.getElementById('chartviewafn'));
						  chart.draw(data, options);
				    }
			 });
		
		} 
	 
	 
	 
	 </script> -->
	 

</body>

</html>
