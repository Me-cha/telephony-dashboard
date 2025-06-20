import axios from "axios";

/* AUTHENTICATION */
// const LOCAL_URL = "http://localhost:3000"; // for docker
const LOCAL_URL = "http://localhost:8000";
const PRE_PROD_URL = "https://agents-backend-ue5m.onrender.com";
const PROD_URL = "https://engine.agents.cliniq360.com";

/* AGENT URL */
const PROD_AGENT_URL = "https://prod.agents.cliniq360.com";
const PRE_PROD_AGENT_URL = "https://pipecat-websocket-server.onrender.com";
const LOCAL_AGENT_URL = "http://localhost:3500";

export let isLocal = false;
let isPreProd = false;

export const BASE_URL = isLocal
  ? LOCAL_URL
  : isPreProd
  ? PRE_PROD_URL
  : PROD_URL;

export const AGENT_URL = isLocal
  ? LOCAL_AGENT_URL
  : isPreProd
  ? PRE_PROD_AGENT_URL
  : PROD_AGENT_URL;

const defaultHeader = () => {
  const access_token = sessionStorage.getItem("token");
  return {
    Authorization: `Bearer ${access_token}`,
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With",
    Accept: "application/json",
  };
};

export const apiRequest = async (
  method,
  endpoint,
  data = null,
  params,
  headers = {}
) => {
  try {
    const url = `${BASE_URL}/${endpoint}`;

    const config = {
      method,
      url,
      params,
      data,
      headers: Object.keys(headers)?.length ? headers : defaultHeader(),
    };

    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 401) {
      window.location.replace("/");
    } else {
      throw new Error(error.response?.data?.detail || error.message);
    }
  }
};

export const prodApiRequest = async (
  method,
  endpoint,
  data = null,
  params,
  headers = {}
) => {
  try {
    const url = `${AGENT_URL}/${endpoint}`;
    console.log(url);

    const config = {
      method,
      url,
      params,
      data,
      headers: Object.keys(headers)?.length ? headers : defaultHeader(),
    };

    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 401) {
      window.location.replace("/");
    } else {
      throw new Error(error.response?.data?.detail || error.message);
    }
  }
};
