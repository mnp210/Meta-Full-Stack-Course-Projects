import { useState } from 'react';

export default function useSubmit(submitImpl) {
  const [isLoading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const submit = async (data) => {
    setLoading(true);
    try {
      if (submitImpl) {
        const res = await submitImpl(data);
        setResponse(res);
        return res;
      }
      await new Promise((resolve) => setTimeout(resolve, 150));
      const ok = !data.email.toLowerCase().includes('fail');
      const res = ok
        ? {
            type: 'success',
            message: `Thanks for your submission ${data.firstName}, we will get back to you shortly!`,
          }
        : {
            type: 'error',
            message: 'Something went wrong, please verify your details and try again later.',
          };
      setResponse(res);
      return res;
    } catch {
      const errRes = {
        type: 'error',
        message: 'Something went wrong, please try again later!',
      };
      setResponse(errRes);
      return errRes;
    } finally {
      setLoading(false);
    }
  };

  return { isLoading, response, submit };
}
