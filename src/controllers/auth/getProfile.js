import userModel from "../../models/user.model.js";

const getProfile = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found.", status: 404 });
        }

        return res.status(200).json({ message: "Profile fetched successfully.", data: user });
    } catch (error) {
        return res.status(500).json({ message: error.message, status: 500 });
    }
};

export default getProfile;
