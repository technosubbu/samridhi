package com.samridhi.controller.session;

import java.io.IOException;
import java.io.PrintWriter;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import com.samridhi.bean.authentication.AuthTable; // Unsure of its exact purpose for multi-login prevention
import com.samridhi.bean.usrmgmt.LoginBean;
import com.samridhi.controller.cryptTool.CryptUtil;
import com.samridhi.service.usermgmt.UserMgmt;
import org.apache.log4j.Logger;

@WebServlet("/LoginServlet")
public class LoginServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    final static Logger log = Logger.getLogger(LoginServlet.class);

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        // --- Date value for AuthTable (Purpose still unclear for multi-login prevention) ---
        String formatdate = "yyyy/MM/dd";
        DateTimeFormatter dtf = DateTimeFormatter.ofPattern(formatdate);
        LocalDateTime now = LocalDateTime.now();
        String datevalue = dtf.format(now);

        UserMgmt um = new UserMgmt();
        LoginBean lb = new LoginBean();
        LoginBean authenticatedUser = null; // Renamed for clarity

        // --- AuthTable logic (Needs re-evaluation for "avoid multiple logins") ---
        AuthTable authTableRecord = um.getAuthList(); // Gets last record
        int authIdValue = 0;
        if (authTableRecord != null && authTableRecord.getAuthid() != null) {
            try {
                authIdValue = Integer.parseInt(authTableRecord.getAuthid());
            } catch (NumberFormatException e) {
                log.error("Error parsing authid: " + authTableRecord.getAuthid(), e);
                // Handle invalid authid (e.g., set to 0 or block login)
            }
        }
        else
        {
        	authIdValue=0;
        }

        // This condition appears to be a global daily auth limit, not user-specific multi-login prevention
        // If authIdValue is > 90, it will always fail login. This is likely not desired.
        // It's blocking ALL logins if the "authid" from the last record exceeds 90.
        boolean allowLoginBasedOnAuthTable = (authTableRecord == null || authIdValue <= 90);

        if (!allowLoginBasedOnAuthTable) {
            sendErrorAlertAndRedirect(request, response, "System login limit reached or configuration error.");
            return; // Stop processing
        }

        // Update AuthTable (if allowed by the 'value <= 90' condition)
        // This implies that each login attempt, regardless of success, creates an AuthTable entry
        // This might be okay for tracking, but not for preventing concurrent user logins.
        AuthTable newAuthEntry = new AuthTable();
        newAuthEntry.setDatevalue(datevalue);
        um.createNewAuthentication(newAuthEntry); // Assuming this increments/tracks daily logins

        // --- User name and password get values ---
        String user = request.getParameter("uname");
        String password = request.getParameter("pass");
        String type = request.getParameter("type");

        // Hash password securely (ensure CryptUtil uses a strong, one-way hash like bcrypt)
        String hashedPassword = CryptUtil.encode(password);

        lb.setUsername(user);
        lb.setPassword(hashedPassword);
        lb.setType(type);

        // Authenticate user
        authenticatedUser = um.getUserDetail(lb);

        if (authenticatedUser == null) {
            sendErrorAlertAndRedirect(request, response, "Invalid Username or Password. Please try again.");
            return; // Stop processing
        }

        // --- Successful Authentication ---
        String userRole = authenticatedUser.getType(); // Use the type from the authenticated user bean
        String actualUsername = authenticatedUser.getUsername(); // Use the username from the authenticated user bean
        //String departmentCode = authenticatedUser.getDepcode(); // Assuming this field exists and is populated

        // --- Session Management ---
        HttpSession session = request.getSession(true); // Create new session if none, or get existing
        session.setAttribute("uname", user); // The input username
        session.setAttribute("username", actualUsername); // The username from the DB (could be same as 'user')
        //session.setAttribute("depcode", departmentCode); // Set the actual department code

        // Set session timeout (e.g., 30 minutes, or longer for admin but not indefinitely)
        // For security, avoid -1 unless explicitly required and understood for non-browser clients.
        // A common default is 30 minutes, 60*60*2 for 2 hours, etc.
        session.setMaxInactiveInterval(30 * 60); // 30 minutes

        // --- Cookie Management ---
        Cookie userNameCookie = new Cookie("cookiename", actualUsername);
        userNameCookie.setMaxAge(15 * 60); // 15 minutes cookie life
        userNameCookie.setHttpOnly(true); // Prevents JavaScript access to the cookie (important for security)
        // userNameCookie.setSecure(true); // Uncomment if your application is always accessed via HTTPS
        response.addCookie(userNameCookie);

        // --- Redirect based on User Role ---
        String redirectPath;
        switch (userRole) {
            case "ant":
                session.setMaxInactiveInterval(-1); // STILL NOT RECOMMENDED FOR WEB APPS
                redirectPath = "/portal/home.jsp";
                break;
            case "accounts":
                redirectPath = "/portal/acchome.jsp";
                break;
            case "inventory":
                redirectPath = "/portal/invhome.jsp";
                break;
            case "stock":
                redirectPath = "/portal/stockhome.jsp";
                break;
            default:
                // Fallback for unknown role
                sendErrorAlertAndRedirect(request, response, "Unknown user role. Contact administrator.");
                return;
        }

        //response.sendRedirect(request.getContextPath() + redirectPath);
        RequestDispatcher rd = request.getRequestDispatcher("/WEB-INF/portal/home.jsp"); // NEW PATH
        rd.forward(request, response);
    }

    // Helper method for error alerts and redirects
    private void sendErrorAlertAndRedirect(HttpServletRequest request, HttpServletResponse response, String message) throws ServletException, IOException {
        RequestDispatcher rd = getServletContext().getRequestDispatcher("/index.html");
        response.setContentType("text/html"); // Ensure content type is set for script
        PrintWriter out = response.getWriter();
        out.println("<script>");
        out.println("alert('" + message.replace("'", "\\'") + "');"); // Sanitize message for JS
        out.println("</script>");
        rd.include(request, response);
    }
}