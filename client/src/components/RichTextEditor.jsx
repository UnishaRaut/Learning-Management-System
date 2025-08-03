import React, { useMemo } from 'react';
import ReactQuill from 'react-quill';
import 'quill/dist/quill.snow.css';

const RichTextEditor = ({ value, onChange }) => {
  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote', 'code-block'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'image'],
      ['clean']
    ]
  }), []);

  return (
    <div className="h-64 mb-4"> {/* Added container with fixed height */}
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        className="h-[70%]" /* Makes the editor take most of container height */
        formats={[
          'header',
          'bold', 'italic', 'underline', 'strike',
          'blockquote', 'code-block',
          'list', 'bullet',
          'link', 'image'
        ]}
      />
    </div>
  );
};

export default RichTextEditor;