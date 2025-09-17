const availability = {
  'prov-1': ['9:00 AM', '10:00 AM', '1:00 PM'],
  'prov-2': ['11:00 AM', '2:00 PM'],
  'prov-3': ['10:00 AM', '3:00 PM']
};

export default function handler(req, res) {
  const { provider_id } = req.query;
  res.status(200).json(availability[provider_id] || []);
}