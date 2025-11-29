import User from "../model/UserModel.js";

export const userregister = async (req, res) => {
  try {
    const { name, age, user_verify } = req.body;

    if (!name || !age) {
      return res.status(400).json({
        message: "please fill the required fields",
        error: true,
        success: false,
      });
    }

    const existing = await User.findOne({
      name,
    });

    if (existing) {
      return res.status(400).json({
        message: "Already registered",
      });
    }

    const register = await User.create({ name, age });

    return res.status(200).json({
      message: "register success",
      register,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const userget = async (req, res) => {
  try {

    const get = await User.find({
    });

    return res.status(200).json({
      message: "register success",
      get,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const userput = async (req, res) => {
  try {

    const get = await User.

    return res.status(200).json({
      message: "register success",
      get,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      message: err.message,
    });
  }
};
