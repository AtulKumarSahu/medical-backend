import Order from "../modal/orderModal";
import ApiResponse from "../utills/apiResponce";
import { findUser } from "../utills/helperFun";

export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const {} = req.body;

    const user = await findUser(userId);
    if (!user) {
      return new ApiResponse(404, "user not found", null).sendResponse(res);
    }

    const order = new Order();
  } catch (error) {}
};
