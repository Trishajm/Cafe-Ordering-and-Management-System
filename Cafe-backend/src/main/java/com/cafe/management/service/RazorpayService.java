package com.cafe.management.service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.stereotype.Service;

@Service
public class RazorpayService {

    private static final String KEY = "rzp_test_SPApZcFMHtuNxP";
    private static final String SECRET = "ypW4RBkZbs542MhwmzCGBihY";

    public Order createOrder(int amount) throws Exception {

        RazorpayClient razorpay = new RazorpayClient(KEY, SECRET);

        JSONObject orderRequest = new JSONObject();

        orderRequest.put("amount", amount * 100); // paise
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "order_rcptid_11");

        return razorpay.orders.create(orderRequest);
    }
}