import userModel from "../../models/user.model.js";

const deleteAccount = async (req, res) => {
    try {
        const user = await userModel.findByIdAndDelete(req.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found.", status: 404 });
        }

        return res.status(200).json({ message: "Account deleted successfully.", status: 200 });
    } catch (error) {
        return res.status(500).json({ message: error.message, status: 500 });
    }
};

export default deleteAccount;
