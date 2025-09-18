
export const sendSuccessResponse = (res, data = {}, message = "Success", code = 200) => {
  return res.status(code).json({
    success: true,
    code,
    message,
    data,
  });
};

export const sendErrorResponse = (res, error = "Something went wrong", code = 500) => {
  return res.status(code).json({
    success: false,
    code,
    message: error.message || error,
  });
};
