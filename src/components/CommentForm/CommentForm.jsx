import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { show } from "../../services/hootService";
import { toast } from "react-toastify";

const CommentForm = (props) => {
  const [formData, setFormData] = useState({ text: "" });
  const { commentId, hootId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const hoot = await show(hootId);
      if (hoot.err) {
        return toast(hoot.err);
      }

      setFormData(hoot.comments.find((comment) => comment._id === commentId));
    };

    if (commentId && hootId) fetchData();

    return () => setFormData({ text: "" });
  }, [hootId, commentId]);

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (hootId && commentId) {
      props.handleUpdateComment(formData, hootId, commentId);
    } else {
      props.handleAddComment(formData);
    }
    props.handleAddComment(formData);
    setFormData({ text: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="text-input">
        {hootId ? "Edit Comment:" : "Your Comment"}
      </label>
      <textarea
        required
        type="text"
        name="text"
        id="text-input"
        value={formData.text}
        onChange={handleChange}
      />
      <button type="submit">SUBMIT COMMENT</button>
    </form>
  );
};

export default CommentForm;
