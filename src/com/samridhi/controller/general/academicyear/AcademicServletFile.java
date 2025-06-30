package com.samridhi.controller.general.academicyear;

import java.io.IOException;
import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet; // Or configure in web.xml
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/AcademicServletFile") // This is the public URL that your AJAX will call
public class AcademicServletFile extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        // Any server-side logic, data fetching, or authentication checks can go here

        // Forward the request to the actual JSP inside WEB-INF
        RequestDispatcher dispatcher = request.getRequestDispatcher("/WEB-INF/portal/academicyear.jsp");
        dispatcher.forward(request, response);
    }
}