
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Spinner
} from "react-bootstrap";
import { toast } from "react-toastify";

import {
  getJobById,
  updateRecruiterJob
} from "../../Api/postApi";

export const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const initialFormData = {
    jobTitle: "",
    companyName: "",
    location: "",
    jobType: "",
    workMode: "",
    salary: "",
    experience: "",
    qualification: "",
    skills: "",
    deadline: "",
    description: "",
    requirements: ""
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await getJobById(id);

        const job = response.data.job;

        if (!job) {
          throw new Error("Job not found");
        }

        setFormData({
          jobTitle: job.jobTitle || "",
          companyName: job.companyName || "",
          location: job.location || "",
          jobType: job.jobType || "",
          workMode: job.workMode || "",
          salary: job.salary || "",
          experience: job.experience || "",
          qualification: job.qualification || "",
          skills: Array.isArray(job.skills)
            ? job.skills.join(", ")
            : job.skills || "",
          deadline: job.deadline
            ? new Date(job.deadline).toISOString().split("T")[0]
            : "",
          description: job.description || "",
          requirements: job.requirements || ""
        });

      } catch (error) {
        console.error("Fetch job error:", error);
        toast.error(
          error.response?.data?.message || "Failed to load job details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    try {
      setSaving(true);

      await updateRecruiterJob(id, {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      });

      toast.success("Job updated successfully!");

      navigate("/recruiterDashboard/manage-jobs");

    } catch (error) {
      console.error("Update job error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update job"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading job details...</p>
      </div>
    );
  }

  return (
    <Container fluid className="p-0">
      <div className="mb-4">
        <h3 className="fw-bold">Edit Job</h3>
        <p className="text-muted">
          Update the details of your job posting.
        </p>
      </div>

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <Row className="g-4">

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Job Title *</Form.Label>
                  <Form.Control
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Company Name *</Form.Label>
                  <Form.Control
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Location *</Form.Label>
                  <Form.Control
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Job Type *</Form.Label>
                  <Form.Select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select job type</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Work Mode *</Form.Label>
                  <Form.Select
                    name="workMode"
                    value={formData.workMode}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select work mode</option>
                    <option value="On-site">On-site</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Salary / Stipend</Form.Label>
                  <Form.Control
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Experience</Form.Label>
                  <Form.Select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                  >
                    <option value="">Select experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3+ years">3+ years</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Qualification</Form.Label>
                  <Form.Control
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Required Skills</Form.Label>
                  <Form.Control
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                  />
                  <Form.Text className="text-muted">
                    Separate skills using commas.
                  </Form.Text>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Application Deadline *</Form.Label>
                  <Form.Control
                    type="date"
                    name="deadline"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>Job Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>Requirements</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <div className="d-flex justify-content-end gap-3">
                  <Button
                    type="button"
                    variant="outline-secondary"
                    disabled={saving}
                    onClick={() =>
                      navigate("/recruiterDashboard/manage-jobs")
                    }
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    disabled={saving}
                  >
                    {saving ? "Saving Changes..." : "Save Changes"}
                  </Button>
                </div>
              </Col>

            </Row>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};
