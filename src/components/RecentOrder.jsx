import { Link } from "react-router-dom";
import getOrderStatus from "../lib/utils";


const RecentOrderData = [
  {
    id: "1",
    product_id: "5434",
    customer_id: "65345",
    customer_name: "Allan Shehe",
    order_date: "2025-05-17 18:14:00",
    order_total: "$35,678",
    current_order_status: "SHIPPED",
    shipment_address: "Westlands",
  },
  {
    id: "2",
    product_id: "7654",
    customer_id: "76432",
    customer_name: "Beatrice Njeri",
    order_date: "2025-05-18 10:30:00",
    order_total: "$12,500",
    current_order_status: "CONFIRMED",
    shipment_address: "Nairobi CBD",
  },
  {
    id: "3",
    product_id: "2345",
    customer_id: "87654",
    customer_name: "John Mwangi",
    order_date: "2025-05-18 15:45:00",
    order_total: "$8,200",
    current_order_status: "DELIVERED",
    shipment_address: "Kilimani",
  },
  {
    id: "4",
    product_id: "8765",
    customer_id: "98765",
    customer_name: "Grace Wanjiku",
    order_date: "2025-05-19 09:20:00",
    order_total: "$21,450",
    current_order_status: "SHIPPED",
    shipment_address: "Karen",
  },
  {
    id: "5",
    product_id: "4321",
    customer_id: "54321",
    customer_name: "Peter Otieno",
    order_date: "2025-05-19 13:15:00",
    order_total: "$5,750",
    current_order_status: "CANCELLED",
    shipment_address: "Langata",
  },
  {
    id: "6",
    product_id: "6789",
    customer_id: "65432",
    customer_name: "Susan Kariuki",
    order_date: "2025-05-20 11:05:00",
    order_total: "$18,300",
    current_order_status: "CONFIRMED",
    shipment_address: "Riverside",
  },
  {
    id: "7",
    product_id: "1122",
    customer_id: "11223",
    customer_name: "David Kimani",
    order_date: "2025-05-20 14:10:00",
    order_total: "$9,450",
    current_order_status: "SHIPPED",
    shipment_address: "Westlands",
  },
  {
    id: "8",
    product_id: "3344",
    customer_id: "33445",
    customer_name: "Mary Wambui",
    order_date: "2025-05-21 09:50:00",
    order_total: "$14,200",
    current_order_status: "CONFIRMED",
    shipment_address: "Kilimani",
  },
  {
    id: "9",
    product_id: "5566",
    customer_id: "55667",
    customer_name: "James Mwangi",
    order_date: "2025-05-21 12:30:00",
    order_total: "$7,300",
    current_order_status: "DELIVERED",
    shipment_address: "Karen",
  },
  {
    id: "10",
    product_id: "7788",
    customer_id: "77889",
    customer_name: "Alice Njeri",
    order_date: "2025-05-22 16:20:00",
    order_total: "$6,800",
    current_order_status: "PENDING",
    shipment_address: "Langata",
  },
];

const RecentOrders = () => {
  return (
    <div className="bg-white px-4 pt-4 pb-4 rounded-sm border border-gray-200 flex-1 w-full overflow-hidden">
      <span className="text-gray-700 font-medium">Recent Orders</span>

      {/* Mobile Scroll Wrapper */}
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[700px] text-gray-700 border-x border-gray-200 rounded-sm text-sm md:text-base">
          <thead className="bg-gray-100 text-gray-600 text-left">
            <tr>
              <td className="p-2">ID</td>
              <td className="p-2">Product ID</td>
              <td className="p-2">Product Name</td>
              <td className="p-2">Order Date</td>
              <td className="p-2">Order Total</td>
              <td className="p-2">Shipping Address</td>
              <td className="p-2">Order Status</td>
            </tr>
          </thead>

          <tbody>
            {RecentOrderData.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-2 whitespace-nowrap">
                  <Link to={`/product/${order.id}`}> #{order.id}</Link>
                </td>
                <td className="p-2 whitespace-nowrap ">
                  <Link to={`/product/${order.product_id}`}>{order.product_id}</Link>
                </td>
                <td className="p-2 whitespace-nowrap">
                  <Link to={`/customer/${order.customer_id}`}>{order.customer_name}</Link>
                </td>
                <td className="p-2 whitespace-nowrap">
                  {new Date(order.order_date).toLocaleDateString()}
                </td>
                <td className="p-2 whitespace-nowrap">{order.order_total}</td>
                <td className="p-2 whitespace-nowrap">{order.shipment_address}</td>
                <td className="p-2 whitespace-nowrap">
                  {getOrderStatus(order.current_order_status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;